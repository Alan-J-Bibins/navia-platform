# Graph Report - navia-frontend  (2026-06-04)

## Corpus Check
- 14 files · ~1,794 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 106 nodes · 98 edges · 14 communities (8 shown, 6 thin omitted)
- Extraction: 100% EXTRACTED · 0% INFERRED · 0% AMBIGUOUS
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `c0b0e358`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- [[_COMMUNITY_Community 0|Community 0]]
- [[_COMMUNITY_Community 2|Community 2]]
- [[_COMMUNITY_Community 3|Community 3]]
- [[_COMMUNITY_Community 4|Community 4]]
- [[_COMMUNITY_Community 5|Community 5]]
- [[_COMMUNITY_Community 6|Community 6]]
- [[_COMMUNITY_Community 7|Community 7]]
- [[_COMMUNITY_Community 9|Community 9]]
- [[_COMMUNITY_Community 10|Community 10]]
- [[_COMMUNITY_Community 11|Community 11]]
- [[_COMMUNITY_Community 12|Community 12]]
- [[_COMMUNITY_Community 13|Community 13]]
- [[_COMMUNITY_Community 14|Community 14]]
- [[_COMMUNITY_Community 15|Community 15]]

## God Nodes (most connected - your core abstractions)
1. `compilerOptions` - 16 edges
2. `scripts` - 7 edges
3. `useSocialStoryGenerationState` - 3 edges
4. `paths` - 2 edges
5. `Page()` - 2 edges
6. `SentenceItem` - 2 edges
7. `StorySchema` - 2 edges
8. `config` - 1 edges
9. `nextConfig` - 1 edges
10. `eslintConfig` - 1 edges

## Surprising Connections (you probably didn't know these)
- `Page()` --calls--> `useSocialStoryGenerationState`  [EXTRACTED]
  app/page.tsx → stores/SocialStoryStateStore.tsx

## Import Cycles
- None detected.

## Communities (14 total, 6 thin omitted)

### Community 0 - "Community 0"
Cohesion: 0.10
Nodes (19): compilerOptions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib, module (+11 more)

### Community 2 - "Community 2"
Cohesion: 0.14
Nodes (14): devDependencies, eslint, eslint-config-next, eslint-plugin-storybook, storybook, @storybook/nextjs-vite, tailwindcss, @tailwindcss/postcss (+6 more)

### Community 3 - "Community 3"
Cohesion: 0.18
Nodes (11): dependencies, lucide-react, next, react, react-dom, sonner, tailwindcss-motion, @tanstack/react-form (+3 more)

### Community 4 - "Community 4"
Cohesion: 0.33
Nodes (5): Default, Disabled, meta, Story, WithValue

### Community 5 - "Community 5"
Cohesion: 0.18
Nodes (10): name, private, scripts, build, build-storybook, dev, lint, start (+2 more)

### Community 7 - "Community 7"
Cohesion: 0.50
Nodes (3): Deploy on Vercel, Getting Started, Learn More

### Community 14 - "Community 14"
Cohesion: 0.29
Nodes (6): Default, Disabled, meta, Secondary, Story, WithValue

### Community 15 - "Community 15"
Cohesion: 0.15
Nodes (14): ApiStoryPage, ApiStorySchema, Page(), PageVisualPrompt, SentenceItem, SentenceType, SocialStoryGenerationState, SocialStorySchema (+6 more)

## Knowledge Gaps
- **80 isolated node(s):** `config`, `nextConfig`, `eslintConfig`, `target`, `lib` (+75 more)
  These have ≤1 connection - possible missing edges or undocumented components.
- **6 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `devDependencies` connect `Community 2` to `Community 5`?**
  _High betweenness centrality (0.067) - this node is a cross-community bridge._
- **Why does `dependencies` connect `Community 3` to `Community 5`?**
  _High betweenness centrality (0.054) - this node is a cross-community bridge._
- **What connects `config`, `nextConfig`, `eslintConfig` to the rest of the system?**
  _80 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Community 0` be split into smaller, more focused modules?**
  _Cohesion score 0.1 - nodes in this community are weakly interconnected._
- **Should `Community 2` be split into smaller, more focused modules?**
  _Cohesion score 0.14285714285714285 - nodes in this community are weakly interconnected._
- **Should `Community 15` be split into smaller, more focused modules?**
  _Cohesion score 0.14705882352941177 - nodes in this community are weakly interconnected._