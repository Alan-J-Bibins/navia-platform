# Graph Report - navia-platform  (2026-06-14)

## Corpus Check
- 32 files · ~3,455 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 160 nodes · 163 edges · 22 communities (15 shown, 7 thin omitted)
- Extraction: 100% EXTRACTED · 0% INFERRED · 0% AMBIGUOUS
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `3b14e4af`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- [[_COMMUNITY_Community 0|Community 0]]
- [[_COMMUNITY_Community 1|Community 1]]
- [[_COMMUNITY_Community 2|Community 2]]
- [[_COMMUNITY_Community 3|Community 3]]
- [[_COMMUNITY_Community 4|Community 4]]
- [[_COMMUNITY_Community 5|Community 5]]
- [[_COMMUNITY_Community 7|Community 7]]
- [[_COMMUNITY_Community 8|Community 8]]
- [[_COMMUNITY_Community 9|Community 9]]
- [[_COMMUNITY_Community 10|Community 10]]
- [[_COMMUNITY_Community 12|Community 12]]
- [[_COMMUNITY_Community 13|Community 13]]
- [[_COMMUNITY_Community 14|Community 14]]
- [[_COMMUNITY_Community 15|Community 15]]
- [[_COMMUNITY_Community 16|Community 16]]
- [[_COMMUNITY_Community 17|Community 17]]
- [[_COMMUNITY_Community 20|Community 20]]
- [[_COMMUNITY_Community 23|Community 23]]

## God Nodes (most connected - your core abstractions)
1. `compilerOptions` - 16 edges
2. `scripts` - 7 edges
3. `auth` - 6 edges
4. `useSocialStoryGenerationState` - 4 edges
5. `signIn()` - 3 edges
6. `paths` - 2 edges
7. `register()` - 2 edges
8. `db` - 2 edges
9. `userTypeEnum` - 2 edges
10. `user` - 2 edges

## Surprising Connections (you probably didn't know these)
- `SocialStorySentenceField()` --calls--> `useSocialStoryGenerationState`  [EXTRACTED]
  app/social-story-demo/page.tsx → stores/SocialStoryStateStore.tsx
- `Page()` --calls--> `useSocialStoryGenerationState`  [EXTRACTED]
  app/social-story-demo/page.tsx → stores/SocialStoryStateStore.tsx

## Import Cycles
- None detected.

## Communities (22 total, 7 thin omitted)

### Community 0 - "Community 0"
Cohesion: 0.10
Nodes (19): compilerOptions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib, module (+11 more)

### Community 1 - "Community 1"
Cohesion: 0.12
Nodes (16): devDependencies, drizzle-kit, eslint, eslint-config-next, eslint-plugin-storybook, storybook, @storybook/nextjs-vite, tailwindcss (+8 more)

### Community 2 - "Community 2"
Cohesion: 0.12
Nodes (17): dependencies, better-auth, dotenv, drizzle-cuid2, drizzle-orm, lucide-react, next, @paralleldrive/cuid2 (+9 more)

### Community 3 - "Community 3"
Cohesion: 0.22
Nodes (11): ApiStoryPage, ApiStorySchema, Page(), SocialStorySentenceField(), PageVisualPrompt, SentenceItem, SentenceType, SocialStoryGenerationState (+3 more)

### Community 4 - "Community 4"
Cohesion: 0.18
Nodes (10): name, private, scripts, build, build-storybook, dev, lint, start (+2 more)

### Community 5 - "Community 5"
Cohesion: 0.24
Nodes (3): { POST, GET }, auth, db

### Community 8 - "Community 8"
Cohesion: 0.33
Nodes (5): Default, Disabled, meta, Secondary, Story

### Community 9 - "Community 9"
Cohesion: 0.33
Nodes (5): Default, Disabled, meta, Story, WithValue

### Community 10 - "Community 10"
Cohesion: 0.50
Nodes (3): Deploy on Vercel, Getting Started, Learn More

### Community 20 - "Community 20"
Cohesion: 0.14
Nodes (13): account, accountRelations, session, sessionRelations, user, userRelations, verification, activity (+5 more)

### Community 23 - "Community 23"
Cohesion: 0.18
Nodes (7): register(), signIn(), userType, TextField(), { fieldContext, formContext, useFieldContext }, { useAppForm, withForm, withFieldGroup }, userTypeEnum

## Knowledge Gaps
- **100 isolated node(s):** `config`, `nextConfig`, `eslintConfig`, `target`, `lib` (+95 more)
  These have ≤1 connection - possible missing edges or undocumented components.
- **7 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `dependencies` connect `Community 2` to `Community 4`?**
  _High betweenness centrality (0.044) - this node is a cross-community bridge._
- **Why does `devDependencies` connect `Community 1` to `Community 4`?**
  _High betweenness centrality (0.042) - this node is a cross-community bridge._
- **What connects `config`, `nextConfig`, `eslintConfig` to the rest of the system?**
  _100 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Community 0` be split into smaller, more focused modules?**
  _Cohesion score 0.1 - nodes in this community are weakly interconnected._
- **Should `Community 1` be split into smaller, more focused modules?**
  _Cohesion score 0.125 - nodes in this community are weakly interconnected._
- **Should `Community 2` be split into smaller, more focused modules?**
  _Cohesion score 0.11764705882352941 - nodes in this community are weakly interconnected._
- **Should `Community 20` be split into smaller, more focused modules?**
  _Cohesion score 0.14285714285714285 - nodes in this community are weakly interconnected._