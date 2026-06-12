const MIDTRANS_BASE_URL = process.env.MIDTRANS_BASE_URL!;
const MIDTRANS_SERVER_KEY = process.env.MIDTRANS_SERVER_KEY!;

export async function createQrisPayment(
  orderId: string,
  amount: number
) {
  const auth = Buffer.from(`${MIDTRANS_SERVER_KEY}:`).toString("base64");

  const response = await fetch(`${MIDTRANS_BASE_URL}/v2/charge`, {
    method: "POST",
    headers: {
      Authorization: `Basic ${auth}`,
      "Content-Type": "application/json",
      Accept: "application/json",
    },
    body: JSON.stringify({
      payment_type: "qris",
      transaction_details: {
        order_id: orderId,
        gross_amount: amount,
      },
    }),
  });

  // Optional: Axios throws an error for non-2xx responses by default. 
  // Fetch does not, so you might want to handle it manually:
  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    throw new Error(`Midtrans API error (${response.status}): ${JSON.stringify(errorData)}`);
  }

  return response.json();
}