var Auth_Token = null;

const Admin_API = "/api/admin/v1";

async function AuthPopup() {}
async function Authenticate(auth_token) {}
async function AddPostProject() {}
async function AddPostBlog() {}
async function UpdateContacts() {}

if (!Auth_Token) {
  AuthPopup((auth_pass, auth_token) => {
    if (!auth_pass) return;
    Authenticate(auth_token);
  });
}
