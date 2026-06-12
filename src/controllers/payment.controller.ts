import type { Request, Response } from "express";
import { createQrisPayment } from "../services/midtrans.service";
import type { MidtransQrisResponse } from "../types/payment.type";

export async function createPayment(
  req: Request,
  res: Response
) {
  try {
    const { orderId, amount } = req.body;

    const result = (await createQrisPayment(orderId, amount)) as MidtransQrisResponse;

    const qrUrl =
      result.actions?.find(
        (action: any) =>
          action.name === "generate-qr-code"
      )?.url || null;

    res.status(201).json({
      success: true,
      transactionId: result.transaction_id,
      orderId: result.order_id,
      amount: result.gross_amount,
      status: result.transaction_status,
      qrUrl,
      expiredAt: result.expiry_time,
      raw: result,
    });
  } catch (error: any) {
    res.status(500).json({
      success: false,
      message:
        error.response?.data ||
        error.message,
    });
  }
}