# Graph Report - navia-platform  (2026-06-30)

## Corpus Check
- 58 files · ~11,172 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 287 nodes · 390 edges · 23 communities (16 shown, 7 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 3 edges (avg confidence: 0.8)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `ac4d853d`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- [[_COMMUNITY_Community 0|Community 0]]
- [[_COMMUNITY_Community 1|Community 1]]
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
- [[_COMMUNITY_Community 16|Community 16]]
- [[_COMMUNITY_Community 17|Community 17]]
- [[_COMMUNITY_Community 20|Community 20]]
- [[_COMMUNITY_Community 21|Community 21]]
- [[_COMMUNITY_Community 23|Community 23]]
- [[_COMMUNITY_Community 24|Community 24]]

## God Nodes (most connected - your core abstractions)
1. `compilerOptions` - 16 edges
2. `SocialStorySchema` - 11 edges
3. `scripts` - 8 edges
4. `auth` - 7 edges
5. `fetchLearners()` - 5 edges
6. `StoryPage` - 5 edges
7. `signIn()` - 4 edges
8. `register()` - 4 edges
9. `signOut()` - 4 edges
10. `db` - 4 edges

## Surprising Connections (you probably didn't know these)
- `registerLearner()` --calls--> `register()`  [EXTRACTED]
  app/(protected)/(therapist)/learners/create/actions.ts → lib/auth/actions.ts
- `LearnerProfile()` --calls--> `formatDateTime()`  [EXTRACTED]
  app/(protected)/(therapist)/components/LearnerProfile.tsx → lib/utils.ts
- `createActivity()` --calls--> `getSession()`  [EXTRACTED]
  app/(protected)/(therapist)/actions.ts → lib/auth/actions.ts
- `SocialStorySentenceField()` --calls--> `useSocialStoryGenerationState`  [EXTRACTED]
  app/social-story-demo/page.tsx → stores/SocialStoryStateStore.tsx
- `Page()` --calls--> `useSocialStoryGenerationState`  [EXTRACTED]
  app/social-story-demo/page.tsx → stores/SocialStoryStateStore.tsx

## Import Cycles
- None detected.

## Communities (23 total, 7 thin omitted)

### Community 0 - "Community 0"
Cohesion: 0.10
Nodes (19): compilerOptions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib, module (+11 more)

### Community 1 - "Community 1"
Cohesion: 0.12
Nodes (17): devDependencies, drizzle-kit, eslint, eslint-config-next, eslint-plugin-storybook, storybook, @storybook/nextjs-vite, tailwindcss (+9 more)

### Community 2 - "Community 2"
Cohesion: 0.08
Nodes (25): dependencies, @base-ui/react, better-auth, compromise, compromise-sentences, dotenv, drizzle-cuid2, drizzle-orm (+17 more)

### Community 3 - "Community 3"
Cohesion: 0.22
Nodes (11): ApiStoryPage, ApiStorySchema, Page(), SocialStorySentenceField(), PageVisualPrompt, SentenceItem, SentenceType, SocialStoryGenerationState (+3 more)

### Community 4 - "Community 4"
Cohesion: 0.11
Nodes (5): EvaluationReportResponse, QualitativeMatrix, Tier1Result, Tier2Result, Tier3Result

### Community 5 - "Community 5"
Cohesion: 0.12
Nodes (10): { POST, GET }, signOut(), authClient, ac, roles, statement, ac, auth (+2 more)

### Community 7 - "Community 7"
Cohesion: 0.16
Nodes (9): registerLearner(), createLearnerSchema, FUNCTIONAL_WORD_RANGES, VERBAL_ABILITIES, AppInput(), AppSelect(), TextField(), { fieldContext, formContext, useFieldContext } (+1 more)

### Community 9 - "Community 9"
Cohesion: 0.33
Nodes (5): Default, Disabled, meta, Story, WithValue

### Community 10 - "Community 10"
Cohesion: 0.50
Nodes (3): Deploy on Vercel, Getting Started, Learn More

### Community 11 - "Community 11"
Cohesion: 0.17
Nodes (11): name, private, scripts, build, build-storybook, dev, format, lint (+3 more)

### Community 12 - "Community 12"
Cohesion: 0.17
Nodes (6): loginFormSchema, CheckboxProps, Checked, Default, meta, Story

### Community 20 - "Community 20"
Cohesion: 0.08
Nodes (27): register(), signIn(), userType, UserRole, VerbalAbilityEnum, db, loginFormSchema, registerFormSchema (+19 more)

### Community 21 - "Community 21"
Cohesion: 0.15
Nodes (13): Page(), getSession(), getUser(), LearnerProfile(), Page(), Page(), formatDateTime(), createActivity() (+5 more)

### Community 23 - "Community 23"
Cohesion: 0.08
Nodes (18): Page(), PageReadabilityEvaluator(), PageHistory, StoryHistoryAction, StoryHistoryState, Change, Props, SentenceItem (+10 more)

## Knowledge Gaps
- **133 isolated node(s):** `config`, `config`, `nextConfig`, `eslintConfig`, `target` (+128 more)
  These have ≤1 connection - possible missing edges or undocumented components.
- **7 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `dependencies` connect `Community 2` to `Community 11`?**
  _High betweenness centrality (0.024) - this node is a cross-community bridge._
- **Why does `devDependencies` connect `Community 1` to `Community 11`?**
  _High betweenness centrality (0.017) - this node is a cross-community bridge._
- **Why does `SocialStorySchema` connect `Community 23` to `Community 4`, `Community 21`?**
  _High betweenness centrality (0.014) - this node is a cross-community bridge._
- **What connects `config`, `config`, `nextConfig` to the rest of the system?**
  _133 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Community 0` be split into smaller, more focused modules?**
  _Cohesion score 0.1 - nodes in this community are weakly interconnected._
- **Should `Community 1` be split into smaller, more focused modules?**
  _Cohesion score 0.11764705882352941 - nodes in this community are weakly interconnected._
- **Should `Community 2` be split into smaller, more focused modules?**
  _Cohesion score 0.08 - nodes in this community are weakly interconnected._