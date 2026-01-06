export function sanitizeForFilename(name: string) {
    return name
        .replace(/[^\w\s'\-]/g, '')
        .replace(/\s+/g, '_');
}

export function getWeaponImageUrl(weapon: { image_url?: string | null; name: string }) {
    if (weapon.image_url && weapon.image_url !== '') return weapon.image_url;
    return `/images/weapons/Weapon_${sanitizeForFilename(weapon.name)}.png`;
}
