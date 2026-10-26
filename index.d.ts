export type CurrencyCode =
  | "USD" | "CAD" | "EUR" | "AED" | "AFN" | "ALL" | "AMD" | "ARS" | "AUD"
  | "AZN" | "BAM" | "BDT" | "BGN" | "BHD" | "BIF" | "BND" | "BOB" | "BRL"
  | "BWP" | "BYN" | "BZD" | "CDF" | "CHF" | "CLP" | "CNY" | "COP" | "CRC"
  | "CVE" | "CZK" | "DJF" | "DKK" | "DOP" | "DZD" | "EEK" | "EGP" | "ERN"
  | "ETB" | "GBP" | "GEL" | "GHS" | "GNF" | "GTQ" | "HKD" | "HNL" | "HRK"
  | "HUF" | "IDR" | "ILS" | "INR" | "IQD" | "IRR" | "ISK" | "JMD" | "JOD"
  | "JPY" | "KES" | "KHR" | "KMF" | "KRW" | "KWD" | "KZT" | "LBP" | "LKR"
  | "LTL" | "LVL" | "LYD" | "MAD" | "MDL" | "MGA" | "MKD" | "MMK" | "MOP"
  | "MUR" | "MXN" | "MYR" | "MZN" | "NAD" | "NGN" | "NIO" | "NOK" | "NPR"
  | "NZD" | "OMR" | "PAB" | "PEN" | "PHP" | "PKR" | "PLN" | "PYG" | "QAR"
  | "RON" | "RSD" | "RUB" | "RWF" | "SAR" | "SDG" | "SEK" | "SGD" | "SOS"
  | "SYP" | "THB" | "TND" | "TOP" | "TRY" | "TTD" | "TWD" | "TZS" | "UAH"
  | "UGX" | "UYU" | "UZS" | "VEF" | "VND" | "XAF" | "XOF" | "YER" | "ZAR"
  | "ZMK" | "ZWL";

export interface CheckoutProps {
  amount: number;
  apiKey: string;
  currency: CurrencyCode;
  businessId: string;
  isTesting?: boolean;
  callbackUrl?: string;
}

export interface CheckoutResponse {
  success: boolean;
  message: string;
  callbackUrl: string | null;
}

export interface WidgetProps extends CheckoutProps {
  onSuccess?: (response: string) => void;
  onError?: () => void;
  onClose?: () => void;
}

export interface WidgetInstance {
  render(selector: string): Promise<void>;
  close(): Promise<void>;
}

export type PayByAppWidgetComponent = (props: WidgetProps) => WidgetInstance;

export interface PaydeetPlugin {
  checkout(props: CheckoutProps): Promise<CheckoutResponse>;
  PayByAppWidget: PayByAppWidgetComponent;
}

declare const paydeet: PaydeetPlugin;
export default paydeet;
