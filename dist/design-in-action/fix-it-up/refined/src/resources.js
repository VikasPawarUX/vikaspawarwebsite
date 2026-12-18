// Station resources are private by default. Cached tools and textures outlive any one station.
const shared = new WeakSet();

export function shareResource(resource) {
  if (resource) shared.add(resource);
  return resource;
}

export function disposeStationResources(root, extraMaterials = []) {
  const resources = new Set(), materials = new Set(extraMaterials);
  root.traverse(o => {
    if (!o.isMesh) return;
    resources.add(o.geometry);
    resources.add(o.userData.lines);
    materials.add(o.userData.base);
    for (const material of Array.isArray(o.material) ? o.material : [o.material]) materials.add(material);
  });
  for (const material of materials) {
    if (!material || shared.has(material)) continue;
    resources.add(material);
    if (material.map?.isTexture && !material.map.isRenderTargetTexture) resources.add(material.map);
  }
  for (const resource of resources) if (resource && !shared.has(resource)) resource.dispose();
}
