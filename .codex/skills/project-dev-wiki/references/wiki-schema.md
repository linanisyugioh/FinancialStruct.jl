# Wiki Index Schema

## Purpose

The Wiki index is a generated retrieval layer over project source records. Source files remain authoritative.

## JSON Shape

```ts
type WikiIndex = {
  generatedAt: string;
  root: string;
  sourceDirs: string[];
  stats: {
    pageCount: number;
    categories: Record<string, number>;
  };
  pages: WikiPage[];
};

type WikiPage = {
  id: string;
  title: string;
  category: string;
  sourcePath: string;
  summary: string;
  tags: string[];
  relatedRequirements: string[];
  relatedDecisions: string[];
  relatedTasks: string[];
  relatedVersions: string[];
  updatedAt: string;
  headings: string[];
  contentPreview: string;
};
```

## Category Rules

Prefer path-based classification before content-based classification.

| Category | Path or Content Signals |
|---|---|
| project-overview | `00_项目总览`, `README` |
| discussions | `讨论`, `01_讨论记录` |
| requirements | `需求`, `02_需求池`, `R-###` |
| decisions | `决策`, `03_决策`, `D-###` |
| tasks | `任务`, `05_开发任务`, `T-###` |
| code-notes | `代码说明`, `06_代码变更` |
| tests | `测试`, `07_测试问题` |
| releases | `版本`, `08_版本发布` |
| retrospectives | `复盘`, `09_阶段复盘` |
| lessons-and-sop | `经验`, `SOP`, `10_经验沉淀` |
| architecture | `架构`, `开发文档` |
| general | fallback |

## Related ID Extraction

Extract IDs with these patterns:

- Requirements: `R-001`, `R-027`
- Decisions: `D-001`, `D-014`
- Tasks: `T-001`, `T-073`
- Versions: `UI-v0.1`, `v1.0`, `P0`

## Answering Rule

When using the index to answer a question, cite `sourcePath`. If the answer depends on details not in the index preview, read the source Markdown file before answering.
