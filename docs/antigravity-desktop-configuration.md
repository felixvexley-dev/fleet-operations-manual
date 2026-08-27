---
id: antigravity-desktop-configuration
title: Antigravity Desktop Configuration
sidebar_label: Desktop App Setup
---

# Antigravity Desktop App: Orchestrator Configuration

When configuring the Antigravity desktop application for a "Top-Level Orchestrator" (an agent responsible for managing architecture and moving files across multiple drives), it is critical to establish absolute safety boundaries. 

The following configuration has been tested and proven to provide maximum agent fluidity while strictly preventing destructive actions (such as accidental file deletion or unauthorized execution).

## 1. Establishing the Security Baseline
To ensure the agent cannot make unauthorized changes outside of its active workspace, the global safety baselines must be established in the **General** settings tab.

*   **Security Preset:** Set to `Default`. This ensures the application will safely default to pausing and asking for permission before running an unverified command or touching a file outside the active folder.
*   **Artifact Review Policy:** Set to `Always Ask`. Because an Orchestrator handles high-level architectural work, this forces the agent to stop and wait for human review before executing any massive technical plans or checklists.

## 2. Hard-Fencing File Access (The Trash Rule)
Agents must be physically prevented from moving files into system trash folders. This acts as a hard failsafe against accidental data loss.

*   Navigate to **File Permissions > File Access Rules**.
*   Add the following paths and set them to **Deny** (both Read and Write if applicable):
    *   The main OS trash: `~/.Trash`
    *   External drive trash: `/.Trashes` (Must be repeated for the root of every mounted external volume).
*   *Why:* Denying write access prevents the agent from deleting files. Denying read access prevents the agent from accidentally parsing deleted files and getting confused during repository audits.

## 3. Command-Line Laws (The Denylist)
To enforce strict data retention, all terminal commands capable of permanent deletion must be globally blacklisted.

*   Navigate to **Terminal & Tooling Permissions > Terminal Commands**.
*   Add the following commands and set them to **Deny**:
    *   `rm`, `rmdir`, `trash`, `unlink`, `dd`, `shred`, `srm`, `truncate`
*   *Note:* Do **not** deny `mv` (Move). The `mv` command is required for "Safe-Supersession" workflows (the process of safely moving older files to an archive or outbox rather than deleting them).

## 4. Application & Background Behaviors
Navigate to the **Application** settings tab to configure background task optimization.

*   **Prevent Sleep:** Set to `ON`. Orchestrator tasks often involve sweeping large amounts of data across multiple drives, which can take a significant amount of time. This prevents the host machine from sleeping and terminating the task mid-execution.
*   **Installed MCP Servers (Customizations):** Specialized data tools (such as `notebooks`, `data-agent-kit`, or `visualization`) often belong to code-editor IDEs and require active socket connections. If they appear with red `ENOENT` errors in the Desktop App, it means the connection is broken or mismatched. To optimize token budget and prevent the agent from hallucinating tool usage, toggle broken or unused tools to `OFF`.

## 5. Browser Safety
*   Navigate to the **Browser** settings tab.
*   **Browser Javascript Execution Policy:** Set to `Request Review`. This ensures the built-in browser cannot execute potentially dangerous JavaScript on external web pages without explicit permission.
