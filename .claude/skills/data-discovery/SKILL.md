---
name: data_discovery
description: Discover and map data assets in a project, directory, or codebase — including databases, files, APIs, and data flows. Use when onboarding to a new project, auditing data sources, understanding what data exists and where it lives, or building a data catalog.
argument-hint: [path or project description]
allowed-tools: Read, Bash, Grep, Glob
user-invocable: true
---

# Data Discovery

Discover all data assets in: **$ARGUMENTS**

Explore the target thoroughly and produce a structured Data Discovery Report covering all sections below.

---

## 1. Discovery Scope
- What was scanned (directory, repo, project, etc.)
- Date of discovery
- Tools / methods used to find assets

## 2. Data Asset Inventory

### 2a. Files & Flat Data
List all data files found (CSV, JSON, JSONL, Parquet, Excel, XML, YAML data files, SQLite, etc.):
| File | Format | Size | Location | Description |
|------|--------|------|----------|-------------|

### 2b. Databases & Connections
Identify any database connection strings, ORM models, migration files, or schema definitions:
| Database | Type (Postgres/MySQL/etc.) | Location (config/env/code) | Tables/Collections |
|----------|---------------------------|---------------------------|-------------------|

### 2c. APIs & External Data Sources
List API calls, webhooks, or external data integrations found in code:
| Endpoint / Service | Method | Data Exchanged | Location in Code |
|-------------------|--------|----------------|-----------------|

### 2d. Data Pipelines & ETL
Identify any ETL scripts, pipeline configs, or transformation logic:
| Pipeline / Script | Input | Output | Schedule/Trigger |
|------------------|-------|--------|-----------------|

### 2e. Configuration & Secrets Files
Flag `.env`, config files, or credential references that hint at data sources (do NOT print secrets):
| File | Data Source Referenced |
|------|----------------------|

---

## 3. Data Flow Diagram (Text)
Describe the data flow in plain text or ASCII:
```
[Source A] --> [Transform] --> [Storage B] --> [Consumers]
```

## 4. Schema Summary
For the most significant data assets, provide a brief schema summary:
- Key tables/collections/fields
- Relationships or foreign keys if detectable
- Primary identifiers

## 5. Data Ownership & Stewardship Signals
- Any README, documentation, or comments that attribute ownership
- Code authors associated with data-heavy modules (from imports/comments)

## 6. Gaps & Unknowns
- Data sources referenced but not found locally (e.g., external APIs with no docs)
- Undocumented files or tables
- Missing schemas or data dictionaries

## 7. Recommendations
List 3–5 next steps:
- What to document or catalog
- What to validate or profile (suggest `/dataprofiling` for key assets)
- Potential data quality or governance concerns to investigate

---

Be thorough — check config files, environment files, ORM models, migration scripts, seed files, test fixtures, and any import/export logic in the codebase. If a path is not provided, scan the current working directory.
