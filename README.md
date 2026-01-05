# FlytBase AI Product Design Assignment  
### AI-Native Operator Experience for Autonomous Security Systems

---

## 🔗 Links

- **Live Demo:** [Deployment](https://shubham.work/flytbase-assignment/)  
- **Figma Design:** [File](https://www.figma.com/design/QlHdHUbEFg53zWi24RC6RI/Flytbase-Assignment?node-id=0-1&t=UVAyTdK2XaWtRSK7-1)  
- **Role Applied:** AI Product Design Intern  

---

## 📌 Overview

This project explores how a human operator supervises an autonomous drone security system during a real intrusion scenario.

The objective was **not** to design another monitoring dashboard, but to rethink how decisions happen when AI systems act faster than humans and stakes are high.

The outcome is a **state-driven, AI-native operator experience** that prioritizes decision clarity, trust in autonomy, and guaranteed evidence capture.

---

## 🧠 Scenario Context

- **Time:** 2:34 AM  
- **Location:** Luxury car dealership  
- **Assets at risk:** ~$8M inventory  
- **Trigger:** Motion sensors + CCTV  
- **System response:** Autonomous drones auto-launch  
- **Human role:** One operator supervising multiple sites  

By the time the operator is alerted, the system is already active.

The experience assumes **AI is the first responder**.  
The human acts as a **supervisor and decision-maker**, not a controller.

---

## 🎯 Core Problem

Traditional security interfaces are built for *monitoring*.

Autonomous systems require interfaces built for *judgment under pressure*.

### Key challenges
- Operators have <60 seconds to assess reality
- Multiple autonomous subsystems act in parallel
- Raw telemetry increases cognitive load
- Evidence capture cannot depend on human attention

The problem is not lack of information.  
The problem is **too much information at the wrong time**.

---

## 🧩 Design Goals

The experience was designed to:

1. Reduce cognitive load during the first critical seconds  
2. Make AI behavior understandable, not opaque  
3. Enable intent-level control instead of asset-level micromanagement  
4. Preserve human override at all times  
5. Guarantee legally valid evidence automatically  

---

## 🧱 Design Principles

### 1. AI acts first, human supervises  
Autonomous execution is the default state.

### 2. State-driven interface  
The UI adapts based on system state, not fixed layouts.

### 3. Intent > Assets  
Operators command outcomes, not individual drones.

### 4. Fewer interactions > More information  
Every interaction was questioned and reduced.

### 5. Trust through clarity  
AI explains actions in plain language, not raw telemetry.

### 6. Evidence is inevitable  
Evidence capture is guaranteed by the system.

---

## 🔄 Experience Flow

### State 1 — Active Intrusion (Assessment)

**Operator goal:**  
Confirm threat legitimacy and decide whether to intervene.

**UI characteristics**
- Single dominant live feed
- Clear AI assertion  
  `2 intruders detected — intrusion confirmed`
- Visual bounding boxes without model noise
- System health indicators (link, recording, evidence secure)

**Intentionally hidden**
- Drone IDs
- Flight telemetry
- Tactical maps
- Historical timelines

Clarity is prioritized over completeness.

---

### State 2 — Autonomous Containment

**System state:**  
Intrusion confirmed. AI executing containment strategy.

**UI expands to show**
- Tactical view
- Drone deployment status
- Live incident timeline
- AI narration of intent

Example:
> "Intruders moving toward north exit. Interceptor drone en route."

**Operator controls (intent-level)**
- Dispatch security team  
- Notify police (share live feed)  
- Pause or override autonomous behavior  

The operator approves or vetoes outcomes, not drone paths.

---

### State 3 — Evidence Capture (Parallel)

Evidence capture runs continuously in the background.

**System guarantees**
- Automatic video, GPS, and timestamp logging
- Chain of custody maintained
- Evidence status always visible (`Recording / Secure`)
- Incident cannot be resolved if evidence is incomplete

**Operator role**
- Optional tagging of critical moments
- No manual recording or file handling

Evidence is intentionally boring and reliable.

---

## ⚠️ Critical Moments (Deep Dive)

### Moment 1 — First 15 Seconds

- **Mental state:** High alert, zero tolerance for ambiguity  
- **AI behavior:** Drones already launched, intrusion validated  
- **Human decision:** Let system proceed or pause execution  

Trust is established here.

---

### Moment 2 — Perimeter Interception

- AI predicts escape vector
- Interceptor drone deployed automatically
- Operator updated in plain language

Example:
> "North exit interception in 8 seconds."

No action required unless behavior changes.

---

### Moment 3 — Evidence Flagging

- AI records continuously
- Operator can flag moments with one action
- AI auto-flags high-value frames (faces, tools, vehicles)

---

## 🧑‍⚖️ Human Override & Safety

At any moment, the operator can:
- Pause autonomous actions
- Override drone behavior
- Escalate or de-escalate response

Human authority is always present, but rarely required.

---

## 🔍 UX Research Summary

Research was grounded in:
- Security operator workflows
- Autonomous system supervision patterns
- Cognitive load principles in high-stress environments

### Key insights
- Operators need decisions, not data
- Early moments require certainty, not exploration
- Autonomous intent must be explicit
- Evidence anxiety increases cognitive load
- Trust improves when AI explains actions proactively

These insights informed the state-driven UI, progressive disclosure, and intent-level control model.

---

## 🤖 AI in My Process

AI was used as a design partner to:
- Explore interaction models rapidly
- Stress-test assumptions
- Remove unnecessary UI
- Shift focus from screens to decisions

The result is a leaner, more confident system.

---

## 🧪 What This Prototype Demonstrates

- AI-first interaction thinking  
- Production-minded UX decisions  
- Builder mindset (working frontend + deployment)  
- Comfort designing with autonomous systems  

---

## 🔮 Future Exploration

- Voice-based supervisory commands
- Multi-site incident summarization
- Trust calibration over time
- AI-generated post-incident narratives

---

## ✅ Conclusion

Autonomous systems don't need better dashboards.

They need interfaces that:
- act before humans
- explain themselves clearly
- disappear when unnecessary
- reappear only when judgment is required

This project explores that balance.

---

## 📬 Submission Notes

This repository includes:
- A working frontend prototype
- A deployed experience
- Full UX and design rationale
- Figma source file

Happy to walk through decisions or iterate further.
