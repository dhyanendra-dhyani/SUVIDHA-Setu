import Fuse from 'fuse.js';
import knowledgeBase from '../data/knowledge-base.json';

const fuse = new Fuse(knowledgeBase, {
    keys: [
        { name: 'question', weight: 0.3 },
        { name: 'keywords', weight: 0.4 },
        { name: 'variants', weight: 0.3 },
    ],
    threshold: 0.3,
    includeScore: true,
});

export function searchKnowledgeBase(query) {
    const results = fuse.search(query);
    if (results.length > 0 && results[0].score < 0.4) {
        return { ...results[0].item, score: 1 - results[0].score };
    }
    return null;
}

export function getTopResults(query, limit = 3) {
    return fuse.search(query).slice(0, limit).map(r => ({ ...r.item, score: 1 - r.score }));
}
