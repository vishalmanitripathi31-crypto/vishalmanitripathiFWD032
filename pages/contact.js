
// SUPABASE CONNECTION

const SUPABASE_URL = "https://fxyoqovzzgjpmqoexefb.supabase.co";

const SUPABASE_KEY = "sb_publishable_QxgL6x6Je5o5L9YhrDxZSQ_VBxxO6aT";

const supabaseClient = window.supabase.createClient(
    SUPABASE_URL,
    SUPABASE_KEY
);


// CONTACT FORM SUBMISSION

const contactForm = document.getElementById("contactForm");

const contactResult = document.getElementById("contactResult");

const submitButton = document.getElementById("submitButton");


contactForm.addEventListener("submit", async function(event) {

    event.preventDefault();

    const studentName = document.getElementById("studentName").value.trim();

    const studentEmail = document.getElementById("studentEmail").value.trim();

    const studentMessage = document.getElementById("studentMessage").value.trim();


    if (!studentName || !studentEmail || !studentMessage) {

        contactResult.textContent = "Please fill in all fields.";

        return;
    }


    submitButton.disabled = true;

    submitButton.textContent = "Submitting...";

    contactResult.textContent = "";


    try {

        const { error } = await supabaseClient
            .from("contact_messages")
            .insert([
                {
                    student_name: studentName,
                    email: studentEmail,
                    message: studentMessage
                }
            ]);

        if (error) {
            throw error;
        }


        contactResult.textContent =
            "Your enquiry has been submitted successfully!";

        contactForm.reset();

    }

   catch (error) {

    console.error("Supabase error:", error);

    contactResult.textContent =
        "Error: " + error.message +
        " | Code: " + (error.code || "N/A");

}

    finally {

        submitButton.disabled = false;

        submitButton.textContent = "Submit Enquiry";

    }

});
