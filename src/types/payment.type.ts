export interface MidtransQrisResponse {
  transaction_id: string;
  order_id: string;
  gross_amount: string;
  transaction_status: string;
  expiry_time?: string;
  actions?: {
    name: string;
    method: string;
    url: string;
  }[];
}