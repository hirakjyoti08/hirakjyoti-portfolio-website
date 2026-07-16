# Graph Report - .  (2026-07-16)

## Corpus Check
- Large corpus: 69 files · ~814,384 words. Semantic extraction will be expensive (many Claude tokens). Consider running on a subfolder, or use --no-semantic to run AST-only.

## Summary
- 85 nodes · 57 edges · 4 communities detected
- Extraction: 82% EXTRACTED · 18% INFERRED · 0% AMBIGUOUS · INFERRED: 10 edges (avg confidence: 0.8)
- Token cost: 0 input · 0 output

## Community Hubs (Navigation)
- [[_COMMUNITY_Blog & Content|Blog & Content]]
- [[_COMMUNITY_Featured Projects|Featured Projects]]
- [[_COMMUNITY_Layout & Navigation|Layout & Navigation]]
- [[_COMMUNITY_Theme & UI|Theme & UI]]

## God Nodes (most connected - your core abstractions)
1. `BlogPost()` - 5 edges
2. `cn()` - 4 edges
3. `getFeaturedProjects()` - 3 edges
4. `getPostBySlug()` - 3 edges
5. `getRelatedPosts()` - 3 edges
6. `useTheme()` - 2 edges
7. `formatDate()` - 2 edges
8. `getReadingTime()` - 2 edges
9. `ThemeToggle()` - 2 edges
10. `FeaturedProjects()` - 2 edges

## Surprising Connections (you probably didn't know these)
- `BlogPost()` --calls--> `formatDate()`  [INFERRED]
  src/pages/BlogPost.jsx → src/utils/utils.js
- `BlogPost()` --calls--> `getReadingTime()`  [INFERRED]
  src/pages/BlogPost.jsx → src/utils/utils.js
- `ThemeToggle()` --calls--> `useTheme()`  [INFERRED]
  src/components/ui/ThemeToggle.jsx → src/context/ThemeContext.jsx
- `Header()` --calls--> `cn()`  [INFERRED]
  src/components/layout/Header.jsx → src/utils/utils.js
- `Navbar()` --calls--> `cn()`  [INFERRED]
  src/components/layout/Navbar.jsx → src/utils/utils.js

## Communities

### Community 0 - "Blog & Content"
Cohesion: 0.21
Nodes (5): getPostBySlug(), getRelatedPosts(), BlogPost(), formatDate(), getReadingTime()

### Community 1 - "Featured Projects"
Cohesion: 0.25
Nodes (3): getFeaturedProjects(), FeaturedProjects(), FeaturedProjects()

### Community 2 - "Layout & Navigation"
Cohesion: 0.29
Nodes (4): Header(), Navbar(), Contact(), cn()

### Community 3 - "Theme & UI"
Cohesion: 0.33
Nodes (2): useTheme(), ThemeToggle()

## Knowledge Gaps
- **Thin community `Theme & UI`** (6 nodes): `getInitialTheme()`, `ThemeProvider()`, `useTheme()`, `ThemeToggle.jsx`, `ThemeContext.jsx`, `ThemeToggle()`
  Too small to be a meaningful cluster - may be noise or needs more connections extracted.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `cn()` connect `Layout & Navigation` to `Blog & Content`?**
  _High betweenness centrality (0.024) - this node is a cross-community bridge._
- **Are the 4 inferred relationships involving `BlogPost()` (e.g. with `getPostBySlug()` and `getRelatedPosts()`) actually correct?**
  _`BlogPost()` has 4 INFERRED edges - model-reasoned connections that need verification._
- **Are the 3 inferred relationships involving `cn()` (e.g. with `Header()` and `Navbar()`) actually correct?**
  _`cn()` has 3 INFERRED edges - model-reasoned connections that need verification._
- **Are the 2 inferred relationships involving `getFeaturedProjects()` (e.g. with `FeaturedProjects()` and `FeaturedProjects()`) actually correct?**
  _`getFeaturedProjects()` has 2 INFERRED edges - model-reasoned connections that need verification._