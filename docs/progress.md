# Progress

- [x] Step 0: project, git, screenshot tools, art direction, shared interfaces
- [~] Step 1: waves and ocean. Wave model tested; three looks render; awaiting fresh-eyes review
- [ ] Step 2: beach and surfer
- [ ] Step 3: paddle out
- [ ] Step 4: catch and ride
- [ ] Step 5: lineup
- [ ] Step 6: finish

## Notes

- `node tests/shot-waves.mjs "look=night&ft=6&kind=shoulder&seed=3" prefix` shoots a breaking wave from six angles
- `node tests/shot-lab.mjs NAME look prefix '[...]'` shoots a lab page
- `node tests/run.mjs file.ts` runs a TypeScript file without a browser
- Wave shape lives twice: `profile.ts` and `profile.glsl.ts`. Change both
- Day look is overexposed near shore; to be tuned in step 6
