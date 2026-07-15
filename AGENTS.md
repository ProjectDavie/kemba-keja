
Conversation with Gemini
Kemba Keja – AI Development Specification

🏡 Project Overview

Kemba Keja is a multi-role rental property platform designed for the Kenyan housing market. The application allows three different user types to use the same application while experiencing completely different interfaces and features depending on their role.

The project is built using:



Expo React Native

Expo Router

TypeScript

Route Groups

Modular Architecture

Each role is isolated into its own route group so that every module behaves like its own mini application while sharing the same authentication and infrastructure.



app

│

├── index.tsx // Role selection

├── _layout.tsx

│

├── (tenant)

├── (agent)

└── (landlord)



👥 User Roles

🏠 Tenant

A tenant searches for rental properties.

Primary goals include:





Browse rentals



Search using filters



Save favourite houses



Contact landlords



View rental history



Manage profile

Folder structure



(tenant)



browse/

home/

manage/

profile/



🤝 Agent

Property agents help landlords advertise houses and connect tenants with available rentals.

Primary goals include





Manage listings



Advertise rentals



Schedule viewings



Communicate with tenants



Manage commissions



View analytics

Folder structure



(agent)



browse/

home/

manage/

profile/



🏢 Landlord

Landlords manage their own rental properties.

Primary goals





Add houses



Edit houses



View tenants



Track occupancy



Receive rental requests



Manage property information

Folder structure



(landlord)



browse/

home/

manage/

profile/



📱 Navigation Philosophy

Each module contains exactly four tabs.



🔍 Browse

Purpose

Discover information.

Examples

Tenant





Browse rentals

Agent





Browse available client requests

Landlord





Browse property performance

Placeholder



🔍 Browse



This is the Browse page.



Content for this module will appear here.



🏠 Home

Purpose

Dashboard for the selected role.

Placeholder



🏠 Home



Welcome back.



Your dashboard widgets will appear here.



⚙️ Manage

Purpose

CRUD functionality.

Examples

Tenant





Saved houses



Applications

Agent





Listings



Clients

Landlord





Properties



Tenants

Placeholder



⚙️ Manage



Management tools will appear here.



👤 Profile

Purpose

Personal account information.

Placeholder



👤 Profile



User profile information.



Logout



The profile page contains a single button



🚪 Logout





which executes





router.replace("/");





This returns the user to the module selection screen.

🚫 Headers

Every screen should have





headerShown: false





There should never be a navigation header visible anywhere inside the application.

Navigation relies entirely on the bottom tabs.

😊 Emojis Instead of Icons

Do not use icon libraries such as:





Ionicons



Lucide



Material Icons



FontAwesome

Instead, use emojis throughout the UI.

Examples



🏡

🏠

🏢

🤝

🔍

⚙️

👤

📍

❤️

💬

⭐

📷

🛏️

🚿

🚗

💰

📅

🚪



This keeps the prototype lightweight and avoids unnecessary dependencies during early development.

🎨 Placeholder Pages

Every page should initially contain only minimal placeholder content.

Example



🏠 Home



Welcome to the Agent Home page.



This section is currently under development.



Another example



⚙️ Manage



Management features for this role will appear here.



No complex UI should be built yet.

The objective is simply to verify routing and navigation before implementing real functionality.

🧱 Architecture Principles

Every module must be completely independent.

Each module has its own





Browse



Home



Manage



Profile

Each folder contains



_layout.tsx

index.tsx



This allows every section to later grow independently without affecting the others.



create an agents.md for the execution of these changes

For each of the three route groups (tenant), (agent), and (landlord), create the following exact 4-tab structure:

app/(role)/_layout.tsx (Bottom Tabs Layout)

app/(role)/browse/index.tsx

app/(role)/home/index.tsx

app/(role)/manage/index.tsx

app/(role)/profile/index.tsx

🎨 Phase 3: Tab Layout Implementation
For every _layout.tsx inside the route groups, implement a Tabs layout with the following strict requirements:

headerShown: false for all tabs.

Use Emojis for tabBarIcon (do not import icon libraries):

browse: 🔍

home: 🏠

manage: ⚙️

profile: 👤

🧱 Phase 4: Placeholder Pages Implementation
Every screen (index.tsx inside the tab folders) must contain simple, minimal placeholder content to verify routing. Do NOT build complex UI.

Standard Template for Placeholder Pages:

TypeScript
import { View, Text, StyleSheet } from 'react-native';

export default function Page() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>[Emoji] [Page Name]</Text>
      <Text style={styles.subtitle}>Content for this module will appear here.</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#fff' },
  title: { fontSize: 24, fontWeight: 'bold', marginBottom: 10 },
  subtitle: { fontSize: 16, color: '#666' }
});
Special Case - Profile Page (profile/index.tsx)
The profile page in all three modules must include a Logout button.

Button text: "🚪 Logout"

Action: Execute router.replace("/") to return the user to the role selection module screen.

✅ Phase 5: Verification
Ensure the following before completing the task:

Are there any icon libraries in package.json? (If yes, remove them).

Is a navigation header visible anywhere? (If yes, add headerShown: false).

Does logout return to / and replace the stack history?
"""

with open('agents.md', 'w', encoding='utf-8') as f:
f.write(content)

return "agents.md created successfully."

print(create_agents_md())


```text?code_stdout&code_event_index=1
agents.md created successfully.

Your Markdown file is ready
MD icon
agents
 MD 
Open

The agents.md file has been scaffolded to enforce the strict architectural boundaries, the emoji-only requirement, and the specific placeholder constraints outlined for the Kemba Keja React Native application. You can feed this directly into your coding agent to initiate the build.




Gemini is AI and can make mistakes.

# Kemba Keja - AI Agent Execution Plan

## 🎯 Project Overview
Target working directory: `D:\ProjectDavie\CODE\kemba-keja`
Framework: Expo React Native, Expo Router, TypeScript
Architecture: Modular Route Groups by User Role

**Core Rule:** Do NOT use icon libraries (Ionicons, Lucide, etc.). Use emojis strictly (e.g., 🏠, 🔍, ⚙️, 👤).
**Core Rule:** Hide all headers globally. Every screen/layout must have `headerShown: false`.

---

## 🏗️ Phase 1: Root Architecture
1. **Root Layout (`app/_layout.tsx`)**
   - Implement a basic `Stack` layout.
   - Apply `screenOptions={{ headerShown: false }}` to the root stack.

2. **Role Selection Screen (`app/index.tsx`)**
   - Build a simple role selection view containing three buttons/cards:
     - 🏠 Tenant -> routes to `/(tenant)/home`
     - 🤝 Agent -> routes to `/(agent)/home`
     - 🏢 Landlord -> routes to `/(landlord)/home`

---

## 👥 Phase 2: Route Groups Scaffold
Create the following directory structure inside `app/`:
```text
app/
├── (tenant)/
├── (agent)/
└── (landlord)/
```

For **each** of the three route groups `(tenant)`, `(agent)`, and `(landlord)`, create the following exact 4-tab structure:

1. `app/(role)/_layout.tsx` (Bottom Tabs Layout)
2. `app/(role)/browse/index.tsx`
3. `app/(role)/home/index.tsx`
4. `app/(role)/manage/index.tsx`
5. `app/(role)/profile/index.tsx`

---

## 🎨 Phase 3: Tab Layout Implementation
For every `_layout.tsx` inside the route groups, implement a `Tabs` layout with the following strict requirements:
- `headerShown: false` for all tabs.
- Use Emojis for `tabBarIcon` (do not import icon libraries):
  - `browse`: 🔍
  - `home`: 🏠
  - `manage`: ⚙️
  - `profile`: 👤

---

## 🧱 Phase 4: Placeholder Pages Implementation
Every screen (`index.tsx` inside the tab folders) must contain simple, minimal placeholder content to verify routing. Do NOT build complex UI.

**Standard Template for Placeholder Pages:**
```tsx
import { View, Text, StyleSheet } from 'react-native';

export default function Page() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>[Emoji] [Page Name]</Text>
      <Text style={styles.subtitle}>Content for this module will appear here.</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#fff' },
  title: { fontSize: 24, fontWeight: 'bold', marginBottom: 10 },
  subtitle: { fontSize: 16, color: '#666' }
});
```

**Special Case - Profile Page (`profile/index.tsx`)**
The profile page in all three modules must include a Logout button.
- Button text: "🚪 Logout"
- Action: Execute `router.replace("/")` to return the user to the role selection module screen.

---

## ✅ Phase 5: Verification
Ensure the following before completing the task:
- Are there any icon libraries in `package.json`? (If yes, remove them).
- Is a navigation header visible anywhere? (If yes, add `headerShown: false`).
- Does logout return to `/` and replace the stack history?
agents.md
Displaying agents.md.

For each of the three route groups (tenant), (agent), and (landlord), create the following exact 4-tab structure:

app/(role)/_layout.tsx (Bottom Tabs Layout)

app/(role)/browse/index.tsx

app/(role)/home/index.tsx

app/(role)/manage/index.tsx

app/(role)/profile/index.tsx

🎨 Phase 3: Tab Layout Implementation
For every _layout.tsx inside the route groups, implement a Tabs layout with the following strict requirements:

headerShown: false for all tabs.

Use Emojis for tabBarIcon (do not import icon libraries):

browse: 🔍

home: 🏠

manage: ⚙️

profile: 👤

🧱 Phase 4: Placeholder Pages Implementation
Every screen (index.tsx inside the tab folders) must contain simple, minimal placeholder content to verify routing. Do NOT build complex UI.

Standard Template for Placeholder Pages:

TypeScript
import { View, Text, StyleSheet } from 'react-native';

export default function Page() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>[Emoji] [Page Name]</Text>
      <Text style={styles.subtitle}>Content for this module will appear here.</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#fff' },
  title: { fontSize: 24, fontWeight: 'bold', marginBottom: 10 },
  subtitle: { fontSize: 16, color: '#666' }
});
Special Case - Profile Page (profile/index.tsx)
The profile page in all three modules must include a Logout button.

Button text: "🚪 Logout"

Action: Execute router.replace("/") to return the user to the role selection module screen.

✅ Phase 5: Verification
Ensure the following before completing the task:

Are there any icon libraries in package.json? (If yes, remove them).

Is a navigation header visible anywhere? (If yes, add headerShown: false).

Does logout return to / and replace the stack history?
"""

with open('agents.md', 'w', encoding='utf-8') as f:
f.write(content)

return "agents.md created successfully."

print(create_agents_md())


```text?code_stdout&code_event_index=1
agents.md created successfully.

Your Markdown file is ready