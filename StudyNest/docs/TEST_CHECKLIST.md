# StudyNest manual test checklist

## Authentication
- [ ] Register with a valid name, email and password.
- [ ] Confirm duplicate email is rejected.
- [ ] Confirm short passwords are rejected.
- [ ] Sign in with correct credentials.
- [ ] Confirm incorrect credentials are rejected.
- [ ] Sign out and sign back in.

## Tasks
- [ ] Create a task with title, description, priority and due date.
- [ ] Edit the task.
- [ ] Mark it complete and active again.
- [ ] Search for a task.
- [ ] Filter active and completed tasks.
- [ ] Delete a task.
- [ ] Sign in as a second user and verify the first user's tasks are private.

## Notes
- [ ] Create a note with a title and content.
- [ ] Edit the note and change its colour.
- [ ] Search note title and content.
- [ ] Delete a note.
- [ ] Sign in as a second user and verify notes are private.

## Deployment
- [ ] Open the frontend live URL.
- [ ] Confirm API `/api/health` returns status `ok`.
- [ ] Register and log in on the deployed app.
- [ ] Create a task and a note on the deployed app.
- [ ] Refresh and confirm data persists.
