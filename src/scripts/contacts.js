async function GetContactSources() {
  try {
    const response_contacts = await fetch("/api/contacts/v1");
    const contacts_text = await response_contacts.text();

    return contacts_text;
  } catch (e) {
    console.log("Failed to get contact sources:", e);
    return 0;
  }
}

function UpdateContacts(contacts) {
  if (contacts_text.data.email) {
    const email = document.getElementById("email");
    email.textContent = contacts.data.email;
  }

  if (contacts_text.data.discord) {
    const email = document.getElementById("discord");
    email.textContent = contacts.data.discord;
  }

  if (contacts_text.data.matrix) {
    const email = document.getElementById("matrix");
    email.textContent = contacts.data.matrix;
  }

  if (contacts_text.data.phonenumber) {
    const email = document.getElementById("phonenumber");
    email.textContent = contacts.data.phonenumber;
  }
}

GetContactSources.then((contacts) => UpdateContacts(contacts));
