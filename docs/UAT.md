# UAT record

## V0.7 integrated prototype only

Historical results reported by the owner. **28/28 PASS**, UI design **4/5**, ease of use **4/5**. Feedback was **None**. Sage Glass approved. These results apply solely to the prototype. They provide no verification of production implementation.

### Habits and goals

1. Create a habit with a custom emoji. **PASS**
2. Create daily and weekly targets. **PASS**
3. Record gym attendance on two dates. **PASS**
4. Verify activity history. **PASS**
5. Create personal and shared goals. **PASS**

### Home inventory

6. Add groceries using exact quantities. **PASS**
7. Add makeup using estimated stock. **PASS**
8. Upload and save a product photo. **PASS**
9. Create a custom category. **PASS**
10. Update remaining stock and backups. **PASS**
11. Verify expiry and PAO calculation. **PASS**
12. Record waste and verify its value. **PASS**

### Smart shopping

13. Import the supermarket sample. **PASS**
14. Review the e-commerce sample. **PASS**
15. Edit extracted quantities before import. **PASS**
16. Verify imported inventory quantities. **PASS**
17. Block duplicate receipt import. **PASS**
18. Check duplicate purchase warnings. **PASS**
19. Mark an item as purchased and verify stock. **PASS**

### Application experience

20. Switch husband and wife profiles. **PASS**
21. Switch English and Indonesian. **PASS**
22. Switch Light, Dark and System appearance. **PASS**
23. Save and retrieve a weekly reflection. **PASS**
24. Save separate reminder preferences. **PASS**
25. Verify navigation and dark mode readability. **PASS**

### New enhancements

26. Create a category with a custom emoji and assign it to a product. **PASS**
27. Search for "shmpoo" and select the existing Shampoo product. **PASS**
28. Verify a purchase updates both inventory and the Home dashboard. **PASS**

## V0.8.0 owner review

**12 Pending. UI design and ease of use Pending.** Acceptance requires 12/12 Pass and both ratings at least 4/5. Automated tests use disposable browser contexts and cannot approve this review.

Open Settings → UAT Center. Use one browser and one preview origin throughout. Results are stored locally. Use fictional issues only. Run F08–F10 first with trial entries, then record the outcomes after full reset. The profile is the only mutable fixture. Full reset clears issues, ratings and outcomes and restores the sample profile. Language and appearance remain personal browser settings.

|Case|Check|Owner result|
|---|---|---|
|F01|All five routes and selected tabs|Pending|
|F02|Profile switch and greeting|Pending|
|F03|Light, dark and system changes|Pending|
|F04|English and Indonesian with reload|Pending|
|F05|Dashboard consistency and stock lists|Pending|
|F06|Quick actions lead to previews|Pending|
|F07|One-handed navigation and scrolling|Pending|
|F08|Trial failure appears with issue in report|Pending|
|F09|Sample reset preserves report|Pending|
|F10|Full reset clears report|Pending|
|F11|Separate local production preview at http://localhost:4173/uat has no fixtures or tools|Pending|
|F12|Family review of Sage Glass readability and usability|Pending|

See README for both local builds. Keep F11 Pending until the separate production preview has been checked. No production deployment is needed.
