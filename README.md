# CHImistry
Run python3 -m http.server 8041 -d dist and open http://localhost:8041. Deploy dist unchanged on any static host. No build or API keys. QR libraries are bundled locally. Original code and graphics use Apache-2.0.

## Archive and limitations
Adapted ACM CHI 2026 programme metadata in dist/data.json remains CC BY-NC-SA 4.0 (https://creativecommons.org/licenses/by-nc-sa/4.0/). Download https://chidigitalexperience.org/data/chi2026/latest.json and run python3 extract.py latest.json to reproduce the schemeVersion 7 subset. Sessions join timeSlots in Barcelona summer time. Contributions with abstracts link to first listed authors via personId. Only a short abstract excerpt is retained. For 2027 replace the snapshot, update timezone and labels, monitor version.json and obtain participant consent before enabling contact.

## Matching
The persona is a playful rule based on the strength answer. The goal appears in the story. English token overlap estimates topic, problem, method, skill and domain from answers and paper text. Method and domain vocabularies are small. In that order the provisional weights are 40/30/10/5/15, 15/25/20/30/10 and 10/50/10/10/20. Complement rewards learning terms with less skill overlap. Surprise rewards a problem overlap across disjoint detected domains. Greedy selection skips duplicate names. Weak matches and archive-order ties are possible. No probabilities, prestige factors or verified skill claims. First-author selection limits representation. Future work includes opt-in profiles independent of publications and multilingual testing.

## Privacy and testing
Answers, saved IDs, and plans persist locally until erased in Data & privacy. No visitor photos are captured or uploaded. Hosting may log network metadata and external DOI links have their own policies. No analytics or messaging. Partner slots are deterministic simulations filtered against local sessions and meetups. Review parallel sessions manually. No invitations are sent.
Test both story paths, save and reload, compare slots before and after adding sessions, preview all three frames, and clear data. Screen-reader, contrast, real-device and user studies remain pending.

Onboarding offers 30 curated suggestions per question. The first four sets use terms found in CHI 2026 titles, abstracts or session names. Attendance goals paraphrase programme activities. These are editorial examples, not an official taxonomy or frequency ranking.

The CHI lettering is redrawn from the supplied conference reference. Conference marks remain with their respective owners and are excluded from the code license. Confirm branding permission before submission.

The landing and discovery illustrations were generated with OpenAI image generation using the project artwork and visual references for direction.
Raleway is bundled locally under the SIL Open Font License 1.1. See dist/Raleway-OFL.txt.
The schematic booth map is a concept for the proposed placement near registration. Replace it with verified directions after organizer approval.

The proposed booth overlays in dist/frames are transparent 1080 × 1350 PNGs. Place a square photo underneath at x=38, y=125, width=1004 px. Confirm booth hardware and print dimensions before production. Regenerate with frames.py using Playwright and Chromium.

The preview lettering uses Caveat under SIL OFL 1.1.

## My Profile
Create a display profile, show its QR, or scan another attendee’s code. A standard phone camera can open the profile link. The in-app scanner needs HTTPS and camera permission. Image import and pasted links work without a camera. QR generation uses qrcode-generator 1.4.4 (MIT), decoding uses jsQR 1.4.0 (Apache-2.0). See dist/vendor.

Only the chosen display name, interests, optional contact and a random profile ID are encoded in a URL fragment. The fragment is readable, unsigned and transferable. Verify identity in person before saving. Anyone with a copy can retain the information. Edits require sharing again. Rescanning the same ID offers an update. Browser storage is local to this origin and device. Removing a profile or clearing data cannot revoke copies elsewhere. Camera frames and QR images are decoded locally. No address book permissions or account are needed.

### Exploration in Connections
Open the dedicated map below the three matches. Pan and zoom to browse twelve additional CHI 2026 authors at a time, open papers and save researchers locally. AI illustrations represent topics inferred from paper titles. Lines are invitations to explore and imply no prior contact or confirmed attendance. Motion can be paused.

Schedule compares locally selected half-hour windows against simulated partner availability. Programme sessions and local meetups block overlapping slots. Suggestions stay on the device.

The constellation uses deterministic force relaxation from irregular starting positions. Topic and method keywords come from titles and abstract excerpts. Lavender suggests overlap, lime suggests different approaches or a learning interest, and pink bridges topic groups. Midpoint stars show link evidence where space permits. Select a researcher and open View research for the text equivalent. The archive extract does not establish shared sessions or coauthorship. Dragging changes only this view. Center fits the current layout.

CHImistry Moment lets attendees record a shared question, idea, surprise or next step in Memories. Notes, optional names and frame choices stay in this browser and can be edited or deleted. No photo is required.
