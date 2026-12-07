import math
import os
import sys
import bpy
import bmesh
from mathutils import Vector, Euler

OUT_DIR = os.path.abspath("public/models")
os.makedirs(OUT_DIR, exist_ok=True)


def reset_scene():
    bpy.ops.wm.read_factory_settings(use_empty=True)
    scene = bpy.context.scene
    scene.unit_settings.system = "METRIC"


def make_material(name, rgba, metallic=0.1, roughness=0.38, emission=None, emission_strength=0.0):
    mat = bpy.data.materials.get(name)
    if mat is None:
        mat = bpy.data.materials.new(name=name)
    mat.use_nodes = True
    nt = mat.node_tree
    bsdf = nt.nodes.get("Principled BSDF")
    if bsdf:
        bsdf.inputs["Base Color"].default_value = rgba
        bsdf.inputs["Metallic"].default_value = metallic
        bsdf.inputs["Roughness"].default_value = roughness
        if emission is not None and "Emission Color" in bsdf.inputs:
            bsdf.inputs["Emission Color"].default_value = emission
            bsdf.inputs["Emission Strength"].default_value = emission_strength
    return mat


def create_palette_materials(accent_rgba, led_rgba):
    return {
        "chassis": make_material("mat_chassis", (0.91, 0.90, 0.87, 1.0), metallic=0.12, roughness=0.34),
        "accent": make_material("mat_accent", accent_rgba, metallic=0.06, roughness=0.36),
        "dark": make_material("mat_dark_trim", (0.12, 0.14, 0.18, 1.0), metallic=0.22, roughness=0.45),
        "metal": make_material("mat_metal", (0.76, 0.79, 0.83, 1.0), metallic=0.78, roughness=0.26),
        "led": make_material("mat_led", led_rgba, metallic=0.0, roughness=0.18, emission=led_rgba, emission_strength=2.2),
    }


def add_beveled_box(name, size, loc=(0, 0, 0), rot=(0, 0, 0), bevel=0.015, segs=3, mat=None):
    mesh = bpy.data.meshes.new(name)
    obj = bpy.data.objects.new(name, mesh)
    bpy.context.collection.objects.link(obj)

    bm = bmesh.new()
    bmesh.ops.create_cube(bm, size=1.0)
    bmesh.ops.scale(bm, vec=Vector(size), verts=bm.verts)
    if bevel > 0:
        bmesh.ops.bevel(
            bm,
            geom=list(bm.edges),
            offset=bevel,
            segments=segs,
            affect="EDGES",
            clamp_overlap=True,
        )
    bm.to_mesh(mesh)
    bm.free()

    obj.location = Vector(loc)
    obj.rotation_euler = Euler(rot, "XYZ")
    for p in mesh.polygons:
        p.use_smooth = True
    if mat:
        obj.data.materials.append(mat)
    return obj


def add_cylinder(name, radius, depth, loc=(0, 0, 0), rot=(0, 0, 0), verts=20, mat=None):
    mesh = bpy.data.meshes.new(name)
    obj = bpy.data.objects.new(name, mesh)
    bpy.context.collection.objects.link(obj)

    bm = bmesh.new()
    bmesh.ops.create_cone(
        bm,
        cap_ends=True,
        cap_tris=False,
        segments=verts,
        radius1=radius,
        radius2=radius,
        depth=depth,
    )
    bm.to_mesh(mesh)
    bm.free()

    obj.location = Vector(loc)
    obj.rotation_euler = Euler(rot, "XYZ")
    for p in mesh.polygons:
        p.use_smooth = True
    if mat:
        obj.data.materials.append(mat)
    return obj


def add_keycap(name, loc=(0, 0, 0), rot=(0, 0, 0), w=0.145, d=0.145, h=0.075, mat=None):
    """Sculpted tapered keycap with concave dish and crisp top chamfer."""
    mesh = bpy.data.meshes.new(name)
    obj = bpy.data.objects.new(name, mesh)
    bpy.context.collection.objects.link(obj)

    bm = bmesh.new()
    bmesh.ops.create_cube(bm, size=1.0)
    bmesh.ops.scale(bm, vec=Vector((w, d, h)), verts=bm.verts)

    # Taper upper face inward like a sculpted DSA/MT3 keycap
    top_verts = [v for v in bm.verts if v.co.z > 0]
    for v in top_verts:
        v.co.x *= 0.78
        v.co.y *= 0.78
    bmesh.ops.bevel(bm, geom=list(bm.edges), offset=0.014, segments=3, affect="EDGES", clamp_overlap=True)
    bm.to_mesh(mesh)
    bm.free()

    obj.location = Vector(loc)
    obj.rotation_euler = Euler(rot, "XYZ")
    for p in mesh.polygons:
        p.use_smooth = True
    if mat:
        obj.data.materials.append(mat)
    return obj


def add_cable(name, points, radius=0.018, mat=None):
    """Smooth Bezier 3D patch / TRRS cable converted to clean mesh for glTF."""
    curve_data = bpy.data.curves.new(name=name, type="CURVE")
    curve_data.dimensions = "3D"
    curve_data.resolution_u = 10
    curve_data.bevel_depth = radius
    curve_data.bevel_resolution = 4

    spline = curve_data.splines.new("BEZIER")
    spline.bezier_points.add(len(points) - 1)
    for i, pt in enumerate(points):
        bp = spline.bezier_points[i]
        bp.co = Vector(pt)
        bp.handle_left_type = "AUTO"
        bp.handle_right_type = "AUTO"

    curve_obj = bpy.data.objects.new(name, curve_data)
    bpy.context.collection.objects.link(curve_obj)
    if mat:
        curve_obj.data.materials.append(mat)

    # Convert to mesh so glTF Draco compresses it cleanly
    bpy.context.view_layer.objects.active = curve_obj
    curve_obj.select_set(True)
    bpy.ops.object.convert(target="MESH")
    curve_obj.select_set(False)
    for p in curve_obj.data.polygons:
        p.use_smooth = True
    return curve_obj


def normalize_and_center():
    """Center all mesh objects at origin and normalize max dimension to ~2.1 units."""
    mesh_objs = [o for o in bpy.context.scene.objects if o.type == "MESH"]
    if not mesh_objs:
        return
    min_v = Vector((1e9, 1e9, 1e9))
    max_v = Vector((-1e9, -1e9, -1e9))
    for o in mesh_objs:
        for corner in o.bound_box:
            wc = o.matrix_world @ Vector(corner)
            min_v.x = min(min_v.x, wc.x)
            min_v.y = min(min_v.y, wc.y)
            min_v.z = min(min_v.z, wc.z)
            max_v.x = max(max_v.x, wc.x)
            max_v.y = max(max_v.y, wc.y)
            max_v.z = max(max_v.z, wc.z)

    center = (min_v + max_v) * 0.5
    size = max_v - min_v
    max_dim = max(size.x, size.y, size.z, 0.001)
    scale_factor = 2.05 / max_dim

    for o in mesh_objs:
        o.location = (o.location - center) * scale_factor
        o.scale = o.scale * scale_factor


def export_glb_and_render(slug, cam_pos=(3.3, -3.5, 2.35), cam_target=(0, 0, 0)):
    normalize_and_center()

    # Export Draco-compressed GLB (meshes only, no cameras/lights)
    glb_path = os.path.join(OUT_DIR, f"{slug}.glb")
    bpy.ops.object.select_all(action="DESELECT")
    for o in bpy.context.scene.objects:
        if o.type == "MESH":
            o.select_set(True)

    bpy.ops.export_scene.gltf(
        filepath=glb_path,
        export_format="GLB",
        use_selection=True,
        export_apply=True,
        export_draco_mesh_compression_enable=True,
        export_draco_mesh_compression_level=6,
        export_normals=True,
        export_materials="EXPORT",
    )

    # Render clean studio transparent PNG preview using Cycles CPU + OIDN denoiser
    scene = bpy.context.scene
    scene.render.engine = "CYCLES"
    scene.cycles.device = "CPU"
    scene.cycles.samples = 24
    scene.cycles.use_denoising = True
    scene.render.film_transparent = True
    scene.render.resolution_x = 640
    scene.render.resolution_y = 480
    scene.render.image_settings.file_format = "PNG"
    scene.render.image_settings.color_mode = "RGBA"
    scene.view_settings.view_transform = "AgX"

    # Soft studio world illumination
    world = bpy.data.worlds.new("StudioWorld")
    scene.world = world
    world.use_nodes = True
    bg = world.node_tree.nodes.get("Background")
    if bg:
        bg.inputs["Color"].default_value = (0.94, 0.95, 0.97, 1.0)
        bg.inputs["Strength"].default_value = 0.72

    # 3-point softbox lighting
    def add_area(name, loc, target, energy, size, color=(1, 1, 1)):
        ld = bpy.data.lights.new(name=name, type="AREA")
        ld.energy = energy
        ld.size = size
        ld.color = color
        lo = bpy.data.objects.new(name=name, object_data=ld)
        bpy.context.collection.objects.link(lo)
        lo.location = Vector(loc)
        direction = Vector(target) - lo.location
        lo.rotation_euler = direction.to_track_quat("-Z", "Y").to_euler()

    add_area("KeyLight", (3.8, -3.2, 4.4), cam_target, 210, 3.2, (1.0, 0.99, 0.96))
    add_area("FillLight", (-4.2, -2.0, 2.2), cam_target, 95, 4.0, (0.86, 0.93, 1.0))
    add_area("RimLight", (-1.5, 4.2, 3.0), cam_target, 145, 2.8, (0.95, 0.97, 1.0))

    cam_data = bpy.data.cameras.new("StudioCam")
    cam_data.lens = 56
    cam_obj = bpy.data.objects.new("StudioCam", cam_data)
    bpy.context.collection.objects.link(cam_obj)
    cam_obj.location = Vector(cam_pos)
    cam_dir = Vector(cam_target) - cam_obj.location
    cam_obj.rotation_euler = cam_dir.to_track_quat("-Z", "Y").to_euler()
    scene.camera = cam_obj

    png_path = os.path.join(OUT_DIR, f"{slug}.png")
    scene.render.filepath = png_path
    bpy.ops.render.render(write_still=True)

    kb = os.path.getsize(glb_path) / 1024
    print(f"[OK] {slug}.glb ({kb:.1f} kB) + {slug}.png")


# =============================================================================
# 1. ENTERPRISE 12U SERVER RACK (Proxmox VE / VMware ESXi)
# =============================================================================
def build_server_rack():
    reset_scene()
    m = create_palette_materials(accent_rgba=(0.74, 0.85, 0.97, 1.0), led_rgba=(0.18, 0.72, 0.50, 1.0))

    rack_w, rack_d, rack_h = 1.24, 1.08, 1.82
    wall = 0.055

    # Outer chassis shell: top, bottom, left, right, back
    add_beveled_box("RackBottom", (rack_w, rack_d, wall), (0, 0, -rack_h / 2), bevel=0.018, mat=m["chassis"])
    add_beveled_box("RackTop", (rack_w, rack_d, wall), (0, 0, rack_h / 2), bevel=0.018, mat=m["chassis"])
    add_beveled_box("RackLeft", (wall, rack_d, rack_h), (-rack_w / 2 + wall / 2, 0, 0), bevel=0.016, mat=m["chassis"])
    add_beveled_box("RackRight", (wall, rack_d, rack_h), (rack_w / 2 - wall / 2, 0, 0), bevel=0.016, mat=m["chassis"])
    add_beveled_box("RackBack", (rack_w - wall, 0.04, rack_h - wall), (0, rack_d / 2 - 0.03, 0), bevel=0.01, mat=m["dark"])

    # Top anodized vent louvers
    for i in range(6):
        vy = -0.34 + i * 0.135
        add_beveled_box(f"TopVent_{i}", (0.86, 0.055, 0.022), (0, vy, rack_h / 2 + 0.024), bevel=0.006, mat=m["dark"])

    # 4 heavy rubber isolation feet
    for sx in (-0.48, 0.48):
        for sy in (-0.40, 0.40):
            add_cylinder(f"Foot_{sx}_{sy}", 0.065, 0.06, (sx, sy, -rack_h / 2 - 0.045), mat=m["dark"])

    # Front brushed aluminum mounting rails
    for sx in (-0.54, 0.54):
        add_beveled_box(f"Rail_{sx}", (0.045, 0.03, rack_h - 0.14), (sx, -rack_d / 2 + 0.04, 0), bevel=0.005, mat=m["metal"])

    # 5 Stacked 2U Server Nodes with hot-swap NVMe bays, latches & status LEDs
    for idx in range(5):
        z = -0.64 + idx * 0.32
        blade_w = 1.02
        blade_h = 0.255
        blade_d = 0.94

        # Recessed main chassis body
        add_beveled_box(f"Blade_{idx}", (blade_w, blade_d, blade_h), (0, 0.02, z), bevel=0.012, mat=m["dark"])
        # Front pastel-anodized faceplate
        face_mat = m["accent"] if idx in (1, 3) else m["chassis"]
        add_beveled_box(f"Face_{idx}", (blade_w + 0.02, 0.045, blade_h - 0.012), (0, -rack_d / 2 + 0.065, z), bevel=0.01, mat=face_mat)

        # 4 Hot-swap NVMe Drive Trays across the front
        for b in range(4):
            bx = -0.34 + b * 0.215
            add_beveled_box(f"Bay_{idx}_{b}", (0.185, 0.032, 0.155), (bx, -rack_d / 2 + 0.038, z), bevel=0.007, mat=m["dark"])
            add_beveled_box(f"Latch_{idx}_{b}", (0.026, 0.022, 0.11), (bx + 0.068, -rack_d / 2 + 0.022, z), bevel=0.005, mat=m["metal"])

        # Right side telemetry LEDs + power button
        add_cylinder(f"LedA_{idx}", 0.016, 0.025, (0.435, -rack_d / 2 + 0.032, z + 0.045), rot=(math.pi / 2, 0, 0), mat=m["led"])
        add_cylinder(f"LedB_{idx}", 0.012, 0.025, (0.435, -rack_d / 2 + 0.032, z - 0.01), rot=(math.pi / 2, 0, 0), mat=m["accent"])
        add_cylinder(f"Pwr_{idx}", 0.022, 0.024, (0.435, -rack_d / 2 + 0.032, z - 0.068), rot=(math.pi / 2, 0, 0), mat=m["metal"])

    export_glb_and_render("server-rack", cam_pos=(3.1, -3.6, 2.0))


def add_shield(name, scale_xy=1.0, depth=0.14, loc=(0, 0, 0), rot=(0, 0, 0), bevel=0.022, mat=None):
    """Crisp beveled heraldic/architectural security shield prism facing -Y."""
    mesh = bpy.data.meshes.new(name)
    obj = bpy.data.objects.new(name, mesh)
    bpy.context.collection.objects.link(obj)

    # 2D shield contour in X-Z plane, extruded along Y
    pts = [
        (0.0, 0.56),
        (0.46, 0.40),
        (0.44, -0.04),
        (0.26, -0.36),
        (0.0, -0.56),
        (-0.26, -0.36),
        (-0.44, -0.04),
        (-0.46, 0.40),
    ]
    bm = bmesh.new()
    front_verts = [bm.verts.new((x * scale_xy, -depth / 2, z * scale_xy)) for (x, z) in pts]
    back_verts = [bm.verts.new((x * scale_xy, depth / 2, z * scale_xy)) for (x, z) in pts]
    bm.faces.new(front_verts)
    bm.faces.new(list(reversed(back_verts)))
    n = len(pts)
    for i in range(n):
        j = (i + 1) % n
        bm.faces.new([front_verts[i], back_verts[i], back_verts[j], front_verts[j]])
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    if bevel > 0:
        bmesh.ops.bevel(
            bm,
            geom=list(bm.edges),
            offset=bevel,
            segments=3,
            affect="EDGES",
            clamp_overlap=True,
        )
    bm.to_mesh(mesh)
    bm.free()

    obj.location = Vector(loc)
    obj.rotation_euler = Euler(rot, "XYZ")
    for p in mesh.polygons:
        p.use_smooth = True
    if mat:
        obj.data.materials.append(mat)
    return obj


# =============================================================================
# 2. CORE NETWORK & PERIMETER SECURITY TOPOLOGY
#    (1U Core Switch Base + Perimeter Firewall Shield + 3 Isolated VLAN Zones)
# =============================================================================
def build_network_switch():
    reset_scene()
    m = create_palette_materials(accent_rgba=(0.96, 0.81, 0.72, 1.0), led_rgba=(0.90, 0.45, 0.22, 1.0))

    # --- A. LOWER ANCHOR: Sleek 1U Core Switch ---
    sw_z = -0.58
    w, d, h = 2.04, 1.02, 0.30
    add_beveled_box("SwitchBody", (w, d, h), (0, 0, sw_z), bevel=0.02, segs=4, mat=m["chassis"])
    add_beveled_box("FrontPlate", (w - 0.08, 0.035, h - 0.055), (0, -d / 2 - 0.006, sw_z), bevel=0.01, mat=m["accent"])

    # Side rackmount ears with bolts
    for sx in (-1, 1):
        add_beveled_box(f"Ear_{sx}", (0.11, 0.038, h - 0.04), (sx * (w / 2 + 0.052), -d / 2 + 0.03, sw_z), bevel=0.007, mat=m["metal"])
        for sz in (-0.07, 0.07):
            add_cylinder(f"Bolt_{sx}_{sz}", 0.016, 0.046, (sx * (w / 2 + 0.06), -d / 2 + 0.03, sw_z + sz), rot=(math.pi / 2, 0, 0), mat=m["dark"])

    # Left OLED telemetry screen + console port
    add_beveled_box("OledBezel", (0.26, 0.024, 0.14), (-0.77, -d / 2 - 0.022, sw_z + 0.015), bevel=0.006, mat=m["dark"])
    add_beveled_box("OledBar", (0.18, 0.014, 0.024), (-0.77, -d / 2 - 0.032, sw_z + 0.028), bevel=0.003, mat=m["led"])
    add_beveled_box("ConsolePort", (0.085, 0.024, 0.058), (-0.77, -d / 2 - 0.022, sw_z - 0.082), bevel=0.004, mat=m["metal"])

    # 16 RJ45 Ethernet Ports (2 rows x 8 cols)
    for col in range(8):
        px = -0.46 + col * 0.125
        for row in range(2):
            pz = sw_z + (0.05 if row == 0 else -0.05)
            add_beveled_box(f"RJ45Frame_{col}_{row}", (0.095, 0.026, 0.078), (px, -d / 2 - 0.022, pz), bevel=0.005, mat=m["metal"])
            add_beveled_box(f"RJ45Hole_{col}_{row}", (0.068, 0.02, 0.052), (px, -d / 2 - 0.03, pz), bevel=0.003, mat=m["dark"])
            if (col + row) % 2 == 0:
                add_cylinder(f"PortLed_{col}_{row}", 0.009, 0.016, (px + 0.03, -d / 2 - 0.034, pz + 0.028), rot=(math.pi / 2, 0, 0), mat=m["led"])

    # 4 Recessed SFP+ Fiber Uplink Cages on the right
    for i in range(4):
        fx = 0.58 + (i % 2) * 0.18
        fz = sw_z + (0.052 if i < 2 else -0.052)
        add_beveled_box(f"SfpCage_{i}", (0.14, 0.038, 0.084), (fx, -d / 2 - 0.026, fz), bevel=0.006, mat=m["metal"])
        add_beveled_box(f"SfpCavity_{i}", (0.11, 0.022, 0.056), (fx, -d / 2 - 0.038, fz), bevel=0.003, mat=m["dark"])

    # Top bus mounting deck on the switch
    add_beveled_box("SwitchTopBus", (0.76, 0.44, 0.055), (0, -0.02, sw_z + h / 2 + 0.022), bevel=0.012, mat=m["dark"])

    # --- B. CENTERPIECE: Sculpted Perimeter Firewall Shield ---
    sh_y = -0.10
    sh_z = 0.24
    # Outer metallic armor shield + dark inner inspection plate + pastel core emblem
    add_shield("FirewallOuter", scale_xy=0.76, depth=0.14, loc=(0, sh_y, sh_z), bevel=0.024, mat=m["metal"])
    add_shield("FirewallCore", scale_xy=0.61, depth=0.175, loc=(0, sh_y, sh_z), bevel=0.016, mat=m["dark"])
    add_shield("FirewallEmblem", scale_xy=0.42, depth=0.20, loc=(0, sh_y, sh_z), bevel=0.012, mat=m["accent"])

    # Glowing packet-inspection scan bar & keyhole/lock micro-detail on shield front
    add_beveled_box("InspectBar", (0.34, 0.03, 0.032), (0, sh_y - 0.105, sh_z + 0.055), bevel=0.006, mat=m["led"])
    add_cylinder("LockRing", 0.055, 0.032, (0, sh_y - 0.105, sh_z - 0.055), rot=(math.pi / 2, 0, 0), mat=m["metal"])
    add_cylinder("LockCore", 0.026, 0.042, (0, sh_y - 0.108, sh_z - 0.055), rot=(math.pi / 2, 0, 0), mat=m["led"])

    # Sleek closed orbital Zero-Trust encryption ring encircling the Firewall Shield
    ring_pts = []
    ring_r = 0.54
    for i in range(16):
        ang = (i / 16.0) * math.tau
        rx = math.cos(ang) * ring_r
        ry = sh_y + math.sin(ang) * 0.24
        rz = sh_z + math.sin(ang) * 0.48
        ring_pts.append((rx, ry, rz))
    ring_curve = bpy.data.curves.new(name="ZeroTrustRing", type="CURVE")
    ring_curve.dimensions = "3D"
    ring_curve.resolution_u = 12
    ring_curve.bevel_depth = 0.014
    ring_curve.bevel_resolution = 4
    rspline = ring_curve.splines.new("BEZIER")
    rspline.use_cyclic_u = True
    rspline.bezier_points.add(len(ring_pts) - 1)
    for i, pt in enumerate(ring_pts):
        bp = rspline.bezier_points[i]
        bp.co = Vector(pt)
        bp.handle_left_type = "AUTO"
        bp.handle_right_type = "AUTO"
    ring_obj = bpy.data.objects.new("ZeroTrustRing", ring_curve)
    bpy.context.collection.objects.link(ring_obj)
    ring_obj.data.materials.append(m["accent"])
    bpy.context.view_layer.objects.active = ring_obj
    ring_obj.select_set(True)
    bpy.ops.object.convert(target="MESH")
    ring_obj.select_set(False)
    for p in ring_obj.data.polygons:
        p.use_smooth = True

    # --- C. UPPER SEGMENTED VLAN TOPOLOGY NODES (3 Isolated Domains) ---
    vlan_nodes = [
        ("VLAN_Clinical", (-0.82, 0.22, 0.72), (0.38, 0.30, 0.24), m["chassis"], m["accent"]),
        ("VLAN_CoreInfra", (0.0, 0.30, 0.98), (0.46, 0.32, 0.26), m["chassis"], m["metal"]),
        ("VLAN_FacilityIoT", (0.82, 0.22, 0.72), (0.38, 0.30, 0.24), m["chassis"], m["accent"]),
    ]
    for vname, (vx, vy, vz), (vw, vd, vh), body_mat, cap_mat in vlan_nodes:
        add_beveled_box(f"{vname}_Body", (vw, vd, vh), (vx, vy, vz), bevel=0.022, segs=3, mat=body_mat)
        add_beveled_box(f"{vname}_Cap", (vw - 0.06, vd - 0.06, 0.045), (vx, vy, vz + vh / 2 + 0.012), bevel=0.01, mat=cap_mat)
        add_beveled_box(f"{vname}_Slit", (vw - 0.10, 0.028, 0.045), (vx, vy - vd / 2 - 0.008, vz + 0.02), bevel=0.005, mat=m["dark"])
        add_cylinder(f"{vname}_Led", 0.018, 0.032, (vx - vw * 0.28, vy - vd / 2 - 0.012, vz - 0.04), rot=(math.pi / 2, 0, 0), mat=m["led"])
        add_beveled_box(f"{vname}_Port", (0.09, 0.024, 0.036), (vx + vw * 0.16, vy - vd / 2 - 0.01, vz - 0.04), bevel=0.004, mat=m["metal"])

    # Subtle twin antennas on the right IoT / wireless VLAN module
    for ax in (0.74, 0.90):
        add_cylinder(f"IoTAntenna_{ax:.2f}", 0.012, 0.19, (ax, 0.30, 0.93), mat=m["dark"])
        add_cylinder(f"IoTTip_{ax:.2f}", 0.018, 0.028, (ax, 0.30, 1.03), mat=m["led"])

    # --- D. OPTICAL FIBER ROUTING BUSES (Switch -> Firewall Shield -> 3 VLANs) ---
    # 1. Twin trunk risers from Switch top bus cleanly into bottom of Firewall Shield
    add_cable("TrunkL", [(-0.20, -0.02, sw_z + h / 2 + 0.03), (-0.18, -0.06, -0.18), (-0.10, sh_y, sh_z - 0.34)], radius=0.022, mat=m["led"])
    add_cable("TrunkR", [(0.20, -0.02, sw_z + h / 2 + 0.03), (0.18, -0.06, -0.18), (0.10, sh_y, sh_z - 0.34)], radius=0.022, mat=m["metal"])

    # 2. Clean SFP+ fiber patch sweeping neatly from Port 0 into SwitchTopBus deck
    add_cable(
        "SfpToBus",
        [(0.58, -d / 2 - 0.04, sw_z + 0.052), (0.58, -d / 2 - 0.20, sw_z + 0.14), (0.46, -0.24, sw_z + h / 2 + 0.08), (0.30, -0.06, sw_z + h / 2 + 0.03)],
        radius=0.017,
        mat=m["led"],
    )

    # 3. Three clean segmented egress optical fibers fanning out behind Firewall Shield to each isolated VLAN
    add_cable("VlanLinkL", [(-0.18, sh_y + 0.08, sh_z + 0.24), (-0.56, 0.12, 0.48), (-0.82, 0.22, 0.60)], radius=0.019, mat=m["accent"])
    add_cable("VlanLinkC", [(0.0, sh_y + 0.08, sh_z + 0.38), (0.0, 0.18, 0.70), (0.0, 0.28, 0.85)], radius=0.021, mat=m["led"])
    add_cable("VlanLinkR", [(0.18, sh_y + 0.08, sh_z + 0.24), (0.56, 0.12, 0.48), (0.82, 0.22, 0.60)], radius=0.019, mat=m["accent"])

    export_glb_and_render("network-switch", cam_pos=(3.25, -4.35, 2.25), cam_target=(0, 0.0, 0.02))


# =============================================================================
# 3. 6x NVIDIA DGX SPARK 100GbE CLUSTER
# =============================================================================
def build_dgx_cluster():
    reset_scene()
    m = create_palette_materials(accent_rgba=(0.74, 0.90, 0.81, 1.0), led_rgba=(0.14, 0.68, 0.44, 1.0))

    # Compact industrial base plinth
    add_beveled_box("ClusterBase", (1.92, 1.24, 0.08), (0, 0, -0.62), bevel=0.02, mat=m["dark"])

    # 6 Sculpted NVIDIA DGX Spark Nodes (2 columns x 3 rows)
    node_w, node_d, node_h = 0.80, 0.96, 0.27
    positions = []
    for row in range(3):
        for col in range(2):
            nx = -0.45 if col == 0 else 0.45
            nz = -0.38 + row * 0.34
            positions.append((nx, 0.0, nz))

            # Main brushed ceramic/metal chassis
            add_beveled_box(f"DGX_{row}_{col}", (node_w, node_d, node_h), (nx, 0, nz), bevel=0.024, segs=4, mat=m["chassis"])
            # Metallic accent side trim collar
            add_beveled_box(f"Trim_{row}_{col}", (node_w + 0.02, node_d - 0.18, 0.045), (nx, 0.02, nz), bevel=0.008, mat=m["metal"])

            # Signature DGX geometric angled louver grille across the front face
            add_beveled_box(f"GrilleBg_{row}_{col}", (node_w - 0.09, 0.03, node_h - 0.07), (nx, -node_d / 2 - 0.005, nz), bevel=0.006, mat=m["dark"])
            for fin in range(7):
                fx = nx - 0.27 + fin * 0.09
                add_beveled_box(
                    f"Fin_{row}_{col}_{fin}",
                    (0.026, 0.042, node_h - 0.09),
                    (fx, -node_d / 2 - 0.014, nz),
                    rot=(0, 0.34, 0),
                    bevel=0.005,
                    mat=m["accent"],
                )

            # Luminous front compute status bar
            add_beveled_box(f"LedBar_{row}_{col}", (0.14, 0.022, 0.022), (nx - 0.26, -node_d / 2 - 0.018, nz + 0.088), bevel=0.004, mat=m["led"])

            # Rear QSFP28 100GbE transceiver port block
            add_beveled_box(f"QSFP_{row}_{col}", (0.24, 0.06, 0.08), (nx, node_d / 2 + 0.02, nz), bevel=0.008, mat=m["metal"])

    # 100GbE QSFP28 Optical Interconnect Cables weaving cleanly between left & right columns + vertical spine
    for row in range(3):
        nz = -0.38 + row * 0.34
        add_cable(
            f"LinkHoriz_{row}",
            [(-0.45, node_d / 2 + 0.04, nz), (-0.22, node_d / 2 + 0.26, nz + 0.03), (0.22, node_d / 2 + 0.26, nz + 0.03), (0.45, node_d / 2 + 0.04, nz)],
            radius=0.022,
            mat=m["led"],
        )

    for col in (-0.45, 0.45):
        sign = -1 if col < 0 else 1
        add_cable(
            f"LinkVert_{col}",
            [(col + sign * 0.36, 0.15, -0.38), (col + sign * 0.56, 0.18, -0.04), (col + sign * 0.36, 0.15, 0.30)],
            radius=0.02,
            mat=m["accent"],
        )

    export_glb_and_render("dgx-cluster", cam_pos=(3.2, -3.5, 2.2))


# =============================================================================
# 4. HAND-SOLDERED RP2040 / QMK SPLIT ERGONOMIC KEYBOARD
# =============================================================================
def build_split_keyboard():
    reset_scene()
    m = create_palette_materials(accent_rgba=(0.96, 0.82, 0.74, 1.0), led_rgba=(0.20, 0.56, 0.88, 1.0))

    col_stagger = [0.0, 0.045, 0.075, 0.045, -0.02]

    for side in (-1, 1):
        # Ergonomic splay & gentle tenting angle for each split half
        half_pivot = Vector((side * 0.68, 0.0, 0.0))
        yaw = -side * 0.18
        tent = side * 0.11

        parent = bpy.data.objects.new(f"HalfPivot_{side}", None)
        bpy.context.collection.objects.link(parent)
        parent.location = half_pivot
        parent.rotation_euler = Euler((0.06, tent, yaw), "XYZ")

        # Sculpted aluminum base case + acrylic bottom diffuser
        case = add_beveled_box(f"Case_{side}", (1.14, 0.72, 0.105), (0, 0, 0), bevel=0.026, segs=4, mat=m["chassis"])
        case.parent = parent

        plate = add_beveled_box(f"Plate_{side}", (1.06, 0.64, 0.024), (0, 0, 0.056), bevel=0.008, mat=m["dark"])
        plate.parent = parent

        # 5 columns x 3 rows of sculpted concave keycaps
        for c in range(5):
            # Inner column closest to center gets OLED/RP2040 next to it
            kx = side * (-0.30 + c * 0.165)
            for r in range(3):
                ky = 0.18 - r * 0.165 + col_stagger[c]
                is_accent = (c == 0 and r == 2) or (c == 4 and r == 0)
                kmat = m["accent"] if is_accent else m["chassis"]
                kc = add_keycap(f"Key_{side}_{c}_{r}", (kx, ky, 0.102), mat=kmat)
                kc.parent = parent

        # 3-Key Ergonomic Thumb Fan Cluster
        for t_idx in range(3):
            tx = -side * (0.14 + t_idx * 0.165)
            ty = -0.34 - t_idx * 0.035
            trot = (0, 0, side * (0.14 * t_idx))
            kmat = m["accent"] if t_idx == 1 else m["metal"]
            tk = add_keycap(f"Thumb_{side}_{t_idx}", (tx, ty, 0.102), rot=trot, w=0.145, d=0.175, mat=kmat)
            tk.parent = parent

        # Exposed RP2040 Controller & Mini OLED Screen near inner edge
        mcu_x = -side * 0.45
        mcu_board = add_beveled_box(f"MCU_{side}", (0.16, 0.34, 0.038), (mcu_x, 0.10, 0.078), bevel=0.006, mat=m["dark"])
        mcu_board.parent = parent
        oled = add_beveled_box(f"OLED_{side}", (0.12, 0.22, 0.016), (mcu_x, 0.12, 0.102), bevel=0.004, mat=m["led"])
        oled.parent = parent

        # Metallic TRRS jack socket on inner side
        jack = add_cylinder(f"Jack_{side}", 0.028, 0.07, (-side * 0.57, 0.20, 0.01), rot=(0, math.pi / 2, 0), mat=m["metal"])
        jack.parent = parent

    # Apply parent transforms before building connecting TRRS cable
    bpy.context.view_layer.update()
    for obj in list(bpy.context.scene.objects):
        if obj.parent is not None:
            mw = obj.matrix_world.copy()
            obj.parent = None
            obj.matrix_world = mw
    for obj in list(bpy.context.scene.objects):
        if obj.type == "EMPTY":
            bpy.data.objects.remove(obj, do_unlink=True)

    # Coiled-arc TRRS cable bridging left and right halves
    add_cable(
        "TRRSCable",
        [(-0.15, 0.26, 0.03), (-0.06, 0.56, 0.08), (0.06, 0.56, 0.08), (0.15, 0.26, 0.03)],
        radius=0.022,
        mat=m["accent"],
    )

    export_glb_and_render("split-keyboard", cam_pos=(0.35, -3.5, 2.75))


if __name__ == "__main__":
    builders = {
        "server-rack": build_server_rack,
        "network-switch": build_network_switch,
        "dgx-cluster": build_dgx_cluster,
        "split-keyboard": build_split_keyboard,
    }
    extra_args = sys.argv[sys.argv.index("--") + 1:] if "--" in sys.argv else []
    targets = [t for t in extra_args if t in builders] if extra_args else list(builders.keys())
    for slug in targets:
        builders[slug]()
    print(f"EXPORTED MODELS: {', '.join(targets)}")
