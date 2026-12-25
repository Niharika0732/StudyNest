# 50 meaningful commit checklist

Make each commit only after the corresponding change is implemented and checked. Adapt the messages to what you actually changed; never create empty or backdated commits just to inflate the count.

1. `chore: initialise StudyNest repository`
2. `chore: add gitignore and project documentation`
3. `chore: scaffold Express server`
4. `feat(api): add MongoDB connection`
5. `feat(models): add user schema`
6. `feat(models): add task schema`
7. `feat(models): add study note schema`
8. `feat(auth): add password hashing`
9. `feat(auth): add registration endpoint`
10. `feat(auth): add login endpoint`
11. `feat(auth): add JWT authentication middleware`
12. `feat(auth): add current-user endpoint`
13. `feat(api): add health check route`
14. `feat(tasks): add list endpoint`
15. `feat(tasks): add create endpoint`
16. `feat(tasks): add task detail endpoint`
17. `feat(tasks): add update endpoint`
18. `feat(tasks): add delete endpoint`
19. `feat(tasks): add completion toggle`
20. `feat(tasks): add priority filtering`
21. `feat(tasks): add task search`
22. `feat(notes): add list endpoint`
23. `feat(notes): add create endpoint`
24. `feat(notes): add update endpoint`
25. `feat(notes): add delete endpoint`
26. `feat(api): validate authentication inputs`
27. `feat(api): validate task and note inputs`
28. `chore(api): add security headers`
29. `chore(api): configure CORS`
30. `chore(api): add request rate limiting`
31. `chore: scaffold React and Vite client`
32. `feat(ui): add responsive application shell`
33. `feat(auth-ui): add login form`
34. `feat(auth-ui): add registration form`
35. `feat(auth-ui): persist session securely for app usage`
36. `feat(ui): add sidebar navigation`
37. `feat(dashboard): add summary cards`
38. `feat(tasks-ui): add task list`
39. `feat(tasks-ui): add create task form`
40. `feat(tasks-ui): add edit and delete actions`
41. `feat(tasks-ui): add completion toggle`
42. `feat(tasks-ui): add filters and search`
43. `feat(notes-ui): add notes grid`
44. `feat(notes-ui): add create and edit note form`
45. `feat(notes-ui): add note search and delete`
46. `style: improve mobile responsive layout`
47. `docs: document environment configuration`
48. `docs: document API endpoints and deployment`
49. `chore: configure Render deployment`
50. `test: complete end-to-end smoke test and fix issues`

## Suggested workflow
After each meaningful unit:
```bash
git status
git add .
git commit -m "your accurate commit message"
git log --oneline -5
```
If multiple checklist items are completed together, split the changes into logical commits where possible. Do not claim the 50-commit requirement is met until `git log --oneline` shows at least 50 genuine commits.
