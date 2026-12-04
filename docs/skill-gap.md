# Skill gap — independent implementation

Concept reference: [TalentBridge](https://github.com/Trinhvhao/TalentBridge), MIT, copyright 2024 Trịnh Văn Hào. No upstream code, datasets or assets are incorporated here.

This feature compares user-entered skill lists in the browser. It deduplicates normalized labels and supports a small explicit alias map. Scores are matched unique requirements divided by total unique requirements, not a hiring probability. Inputs are transient React state and are not sent to the server or persisted. No API key or AI model is needed.

## Acceptance

- Empty requirements return no score.
- Exact normalized matching avoids Java/JavaScript false positives.
- Common aliases and duplicate labels are handled.
- Closing the detail view discards inputs; switching records remounts the panel.
- The existing CI runs the added unit tests, build and browser regression suite.

## Limitations

No NLP, CV upload, semantic matching, saved skills, or automated recommendations. Browser-specific acceptance and deployment still require verification for this revision.
