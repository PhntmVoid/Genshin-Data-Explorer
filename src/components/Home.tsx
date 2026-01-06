import { useEffect, useState } from 'react';
import useApiList from '../hooks/useApiList';
import { sanitizeForFilename, getWeaponImageUrl } from '../utils/image';

type Suggestion = {
    id: number | string;
    kind: 'character' | 'weapon' | 'artifact';
    name: string;
    subtitle?: string;
    image?: string | null;
};

function pickRandom<T>(arr: T[], n = 1) {
    const copy = [...arr];
    const res: T[] = [];
    while (res.length < n && copy.length) {
        const i = Math.floor(Math.random() * copy.length);
        res.push(copy.splice(i, 1)[0]);
    }
    return res;
}

export default function Home() {
    const { data: characters } = useApiList<any>('/api/characters', []);
    const { data: weapons } = useApiList<any>('/api/weapons', []);
    const { data: artifacts } = useApiList<any>('/api/artifacts', []);

    const [suggestions, setSuggestions] = useState<Suggestion[]>([]);

    // Configuration: how many to pick per category and total suggestions to show
    const PER_CATEGORY = 4;
    const MAX_SUGGESTIONS = 12;

    useEffect(() => {
        const picks: Suggestion[] = [];
        if (characters && characters.length) {
            const c = pickRandom(characters, PER_CATEGORY);
            c.forEach((ch: any) =>
                picks.push({ id: ch.id, kind: 'character', name: ch.name, subtitle: ch.element || '', image: ch.image_url || `/images/characters/${sanitizeForFilename(ch.name)}.png` })
            );
        }
        if (weapons && weapons.length) {
            const w = pickRandom(weapons, PER_CATEGORY);
            w.forEach((wp: any) =>
                picks.push({ id: wp.id, kind: 'weapon', name: wp.name, subtitle: wp.type || '', image: getWeaponImageUrl(wp) })
            );
        }
        if (artifacts && artifacts.length) {
            const a = pickRandom(artifacts, PER_CATEGORY);
            a.forEach((ar: any) =>
                picks.push({ id: ar.id, kind: 'artifact', name: ar.set_name || ar.piece_name || ar.name, subtitle: ar.piece_type || '', image: ar.image_url || `/images/artifacts/${sanitizeForFilename(ar.set_name || ar.piece_name || ar.name)}.png` })
            );
        }

        // Shuffle picks and limit to MAX_SUGGESTIONS
        setSuggestions(picks.sort(() => Math.random() - 0.5).slice(0, MAX_SUGGESTIONS));
    }, [characters, weapons, artifacts]);

    return (
        <div className="min-h-[60vh] p-6">
            <div className="max-w-7xl mx-auto">
                <div className="bg-slate-800/60 backdrop-blur-sm rounded-xl p-8 border border-slate-700 shadow-lg">
                    <h1 className="text-3xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-amber-400 via-yellow-300 to-amber-500 mb-4">
                        Genshin Impact Wiki
                    </h1>
                    <p className="text-slate-300 mb-4">
                        Welcome to the community Genshin Impact Wiki — a compact, searchable reference of characters, weapons, and artifact sets. Use the filters and search to quickly find builds and stats, click any card to open full details and artwork, or open the interactive map to explore locations.
                    </p>
                    <div className="mt-6">
                        <h2 className="text-xl text-white font-semibold mb-3">Suggestions — you might like</h2>
                        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                            {suggestions.length === 0 ? (
                                <div className="text-slate-400">Loading suggestions...</div>
                            ) : (
                                suggestions.map((s) => (
                                    <div key={`${s.kind}-${s.id}`} className="bg-slate-700/40 rounded-xl p-6 border border-slate-700 flex items-center gap-4 min-h-[96px]">
                                        <div className="w-32 h-32 flex-shrink-0 bg-slate-600 rounded-lg overflow-hidden flex items-center justify-center">
                                            {s.image ? (
                                                <img
                                                    src={s.image}
                                                    alt={s.name}
                                                    className={`object-cover w-full h-full`}
                                                    style={s.kind === 'character' ? { objectPosition: '50% 30%' } : undefined}
                                                />
                                            ) : (
                                                <div className="text-slate-300">No image</div>
                                            )}
                                        </div>
                                        <div className="flex-1">
                                            <div className="text-white font-semibold text-lg">{s.name}</div>
                                            {s.subtitle && <div className="text-slate-300 text-base">{s.subtitle}</div>}
                                            <div className="mt-2 text-sm text-slate-400">{s.kind}</div>
                                        </div>
                                    </div>
                                ))
                            )}
                        </div>
                        <div className="mt-4">
                            <button
                                onClick={() => {
                                    // regenerate by updating state from existing arrays using the same config
                                    const picks: Suggestion[] = [];
                                    if (characters && characters.length) {
                                        const c = pickRandom(characters, PER_CATEGORY);
                                        c.forEach((ch: any) =>
                                            picks.push({ id: ch.id, kind: 'character', name: ch.name, subtitle: ch.element || '', image: ch.image_url || `/images/characters/${sanitizeForFilename(ch.name)}.png` })
                                        );
                                    }
                                    if (weapons && weapons.length) {
                                        const w = pickRandom(weapons, PER_CATEGORY);
                                        w.forEach((wp: any) =>
                                            picks.push({ id: wp.id, kind: 'weapon', name: wp.name, subtitle: wp.type || '', image: getWeaponImageUrl(wp) })
                                        );
                                    }
                                    if (artifacts && artifacts.length) {
                                        const a = pickRandom(artifacts, PER_CATEGORY);
                                        a.forEach((ar: any) =>
                                            picks.push({ id: ar.id, kind: 'artifact', name: ar.set_name || ar.piece_name || ar.name, subtitle: ar.piece_type || '', image: ar.image_url || `/images/artifacts/${sanitizeForFilename(ar.set_name || ar.piece_name || ar.name)}.png` })
                                        );
                                    }
                                    setSuggestions(picks.sort(() => Math.random() - 0.5).slice(0, MAX_SUGGESTIONS));
                                }}
                                className="px-4 py-2 bg-amber-500 text-slate-900 rounded-md mt-2 hover:brightness-95"
                            >
                                Refresh suggestions
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
