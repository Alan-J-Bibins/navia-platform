# Graph Report - navia-platform  (2026-07-05)

## Corpus Check
- 62 files · ~12,600 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 301 nodes · 411 edges · 26 communities (19 shown, 7 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 3 edges (avg confidence: 0.8)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `db06945a`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- [[_COMMUNITY_Community 0|Community 0]]
- [[_COMMUNITY_Community 1|Community 1]]
- [[_COMMUNITY_Community 2|Community 2]]
- [[_COMMUNITY_Community 3|Community 3]]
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
- [[_COMMUNITY_Community 19|Community 19]]
- [[_COMMUNITY_Community 20|Community 20]]
- [[_COMMUNITY_Community 21|Community 21]]
- [[_COMMUNITY_Community 23|Community 23]]
- [[_COMMUNITY_Community 25|Community 25]]

## God Nodes (most connected - your core abstractions)
1. `compilerOptions` - 16 edges
2. `SocialStorySchema` - 13 edges
3. `scripts` - 8 edges
4. `auth` - 7 edges
5. `fetchLearners()` - 5 edges
6. `StoryPage` - 5 edges
7. `signIn()` - 4 edges
8. `register()` - 4 edges
9. `signOut()` - 4 edges
10. `db` - 4 edges

## Surprising Connections (you probably didn't know these)
- `LearnerProfile()` --calls--> `formatDateTime()`  [EXTRACTED]
  app/(protected)/(therapist)/components/LearnerProfile.tsx → lib/utils.ts
- `registerLearner()` --calls--> `register()`  [EXTRACTED]
  app/(protected)/(therapist)/learners/create/actions.ts → lib/auth/actions.ts
- `createActivity()` --calls--> `getSession()`  [EXTRACTED]
  app/(protected)/(therapist)/actions.ts → lib/auth/actions.ts
- `SocialStorySentenceField()` --calls--> `useSocialStoryGenerationState`  [EXTRACTED]
  app/social-story-demo/page.tsx → stores/SocialStoryStateStore.tsx
- `Page()` --calls--> `useSocialStoryGenerationState`  [EXTRACTED]
  app/social-story-demo/page.tsx → stores/SocialStoryStateStore.tsx

## Import Cycles
- None detected.

## Communities (26 total, 7 thin omitted)

### Community 0 - "Community 0"
Cohesion: 0.10
Nodes (19): compilerOptions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib, module (+11 more)

### Community 1 - "Community 1"
Cohesion: 0.07
Nodes (28): devDependencies, drizzle-kit, eslint, eslint-config-next, eslint-plugin-storybook, storybook, @storybook/nextjs-vite, tailwindcss (+20 more)

### Community 2 - "Community 2"
Cohesion: 0.08
Nodes (25): dependencies, @base-ui/react, better-auth, compromise, compromise-sentences, dotenv, drizzle-cuid2, drizzle-orm (+17 more)

### Community 3 - "Community 3"
Cohesion: 0.22
Nodes (11): ApiStoryPage, ApiStorySchema, Page(), SocialStorySentenceField(), PageVisualPrompt, SentenceItem, SentenceType, SocialStoryGenerationState (+3 more)

### Community 5 - "Community 5"
Cohesion: 0.10
Nodes (14): { POST, GET }, getUser(), signIn(), signOut(), userType, authClient, ac, roles (+6 more)

### Community 9 - "Community 9"
Cohesion: 0.33
Nodes (5): Default, Disabled, meta, Story, WithValue

### Community 10 - "Community 10"
Cohesion: 0.50
Nodes (3): Deploy on Vercel, Getting Started, Learn More

### Community 11 - "Community 11"
Cohesion: 0.18
Nodes (8): createLearnerSchema, FUNCTIONAL_WORD_RANGES, VERBAL_ABILITIES, AppInput(), AppSelect(), TextField(), { fieldContext, formContext, useFieldContext }, { useAppForm, withForm, withFieldGroup }

### Community 12 - "Community 12"
Cohesion: 0.17
Nodes (6): loginFormSchema, CheckboxProps, Checked, Default, meta, Story

### Community 19 - "Community 19"
Cohesion: 0.14
Nodes (5): EvaluationReportResponse, QualitativeMatrix, Tier1Result, Tier2Result, Tier3Result

### Community 20 - "Community 20"
Cohesion: 0.09
Nodes (25): register(), UserRole, registerLearner(), VerbalAbilityEnum, db, registerFormSchema, RegisterFormValues, USER_ROLES (+17 more)

### Community 21 - "Community 21"
Cohesion: 0.22
Nodes (6): Page(), LearnerProfile(), Page(), formatDateTime(), fetchLearners(), LearnerWithUser

### Community 23 - "Community 23"
Cohesion: 0.08
Nodes (22): Page(), getSession(), PageHistory, StoryHistoryAction, StoryHistoryState, Change, Props, EvaluationMetrics (+14 more)

### Community 25 - "Community 25"
Cohesion: 0.18
Nodes (7): PageReadabilityEvaluator(), Default, Disabled, meta, Secondary, Story, analyzePageReadability()

## Knowledge Gaps
- **135 isolated node(s):** `config`, `config`, `nextConfig`, `eslintConfig`, `target` (+130 more)
  These have ≤1 connection - possible missing edges or undocumented components.
- **7 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `SocialStorySchema` connect `Community 23` to `Community 19`?**
  _High betweenness centrality (0.026) - this node is a cross-community bridge._
- **Why does `dependencies` connect `Community 2` to `Community 1`?**
  _High betweenness centrality (0.022) - this node is a cross-community bridge._
- **What connects `config`, `config`, `nextConfig` to the rest of the system?**
  _135 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Community 0` be split into smaller, more focused modules?**
  _Cohesion score 0.1 - nodes in this community are weakly interconnected._
- **Should `Community 1` be split into smaller, more focused modules?**
  _Cohesion score 0.06896551724137931 - nodes in this community are weakly interconnected._
- **Should `Community 2` be split into smaller, more focused modules?**
  _Cohesion score 0.08 - nodes in this community are weakly interconnected._
- **Should `Community 5` be split into smaller, more focused modules?**
  _Cohesion score 0.10037878787878787 - nodes in this community are weakly interconnected._