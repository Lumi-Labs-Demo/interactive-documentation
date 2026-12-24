## Build Interactive Documentation in Notion

Copy this prompt into your coding agent. Fill in **Context** or let the agent ask for the missing details. [View the source repository](https://github.com/Lumi-Labs-Demo/interactive-documentation).

```text
Build and deploy a custom block in Notion. If I haven’t described what to build, ask first.

Context
- Block: Interactive Documentation
- Workspace ID: <your Notion workspace ID>
- Target: <existing custom block or custom page URL>
- Parent for any new databases: <Notion page URL, if needed>

Read all seven steps before starting. Use the repository in Step 7 as the source of truth, not the starter UI. Ask for missing context before making changes.

1. Set up
   Read https://developers.notion.com/custom-blocks/quickstart.
   Install the Notion CLI (ntn) if missing. Otherwise run `ntn update`.

2. Log in to the workspace
   Use `ntn login` with the workspace ID in Context. Confirm the active workspace and use it for every CLI command.

3. Build
   Create a new Worker from the custom template in a fresh directory:
   ntn workers new interactive-documentation --template custom
   cd interactive-documentation
   Read AGENTS.md in both projects. Bring over the repository’s Worker declaration, frontend, assets and required dependencies. Keep the new Worker identity. Never reuse another workspace’s workers.json, IDs, credentials or private data.
   Inspect src/index.ts and the UI for the schema and permissions. Reuse compatible databases I identify. Connect any declared page bindings. Do not add unrelated data sources. Do not overwrite existing data.

4. Verify locally
   Run the project checks and `ntn workers customblocks dev`. Test the main workflow, empty states and applicable data interactions in the dev shell using local test data.

5. Deploy
   Run `ntn workers deploy` from the new project. Connect the deployed definition to the existing target in Context and attach all required bindings. Preserve unrelated bindings and permissions.

6. Verify deploy
   Read back the deployed definition and instance bindings. Test the main workflow in Notion with the actual data sources. Use disposable records for authorized write tests and remove them afterward. Report the Notion URL, verified behavior and any remaining setup.

7. Build from this repository and verify completeness
   https://github.com/Lumi-Labs-Demo/interactive-documentation
   Confirm the deployed Interactive Documentation matches this repository’s implementation, not the template. Check that all necessary databases and pages are connected. Fix any gaps and repeat verification after changes.
   This Worker declares no database bindings. Do not create an unnecessary database.

Guides
SDK: https://developers.notion.com/custom-blocks/overview
Dev shell: https://developers.notion.com/custom-blocks/guides/preview
```

---

# Build your first Worker

A custom page guide to Worker creation, with all 19 original visuals from the TechCrunch RSS workshop. The source images are stored in `blocks/hello-world/public/workshop` and captions in `blocks/hello-world/src/workshop-images.json`. Progress is session-only; the page has no database bindings.

Run `pnpm install --frozen-lockfile`, `npm run check`, and `ntn workers customblocks dev --json` to preview. Deploy changes to the existing Worker from this directory with `ntn workers deploy --json`. See `AGENTS.md` for project requirements and identifiers.
