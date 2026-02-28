import emailjs from "emailjs-com";

export interface FormData {
  name: string;
  email: string;
  message: string;
  [key: string]: string; 
}

export const sendEmail = async (formData: FormData) => {
  try {
    const result = await emailjs.send(
      "service_miun9oe",
      "template_b17ulvn",
      formData,
      "EuFmtXARRdCXOgEsl"
    );
    return { success: true, result };
  } catch (error) {
    return { success: false, error };
  }
};