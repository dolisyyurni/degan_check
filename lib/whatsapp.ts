type WhatsAppNotification = {
  orderNumber: string;
  customerName: string;
  customerPhone: string;
  total: number;
  paymentMethod: string;
  paymentStatus: string;
};

export async function sendAdminNotification(
  order: WhatsAppNotification
) {
  const token = process.env.WHATSAPP_ACCESS_TOKEN;
  const phoneNumberId = process.env.WHATSAPP_PHONE_NUMBER_ID;
  const adminNumber = process.env.WHATSAPP_ADMIN_NUMBER;
  const version = process.env.WHATSAPP_API_VERSION;
  
  if (!token || !phoneNumberId || !adminNumber || !version) {
    throw new Error("WhatsApp configuration is incomplete.");
  }

  const response = await fetch(
    `https://graph.facebook.com/${version}/${phoneNumberId}/messages`,
    {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        messaging_product: "whatsapp",
        recipient_type: "individual",
        to: adminNumber,
        type: "template",
        template: {
          name: "new_order_admin",
          language: {
            code: "id",
          },
          components: [
            {
              type: "body",
              parameters: [
                { type: "text", text: order.orderNumber },
                { type: "text", text: order.customerName },
                { type: "text", text: order.customerPhone },
                {
                  type: "text",
                  text: `Rp${order.total.toLocaleString("id-ID")}`,
                },
                { type: "text", text: order.paymentMethod },
                { type: "text", text: order.paymentStatus },
              ],
            },
          ],
        },
      }),
    }
  );

  const result = await response.json();

  if (!response.ok) {
    console.error("WhatsApp API error:", result);
    throw new Error("Failed to send WhatsApp notification.");
  }

  return result;
}
