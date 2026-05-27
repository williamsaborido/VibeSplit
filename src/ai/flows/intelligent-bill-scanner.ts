'use server';
/**
 * @fileOverview A Genkit flow for scanning receipts to extract bill details.
 *
 * - intelligentBillScanner - A function that handles the receipt scanning and data extraction process.
 * - IntelligentBillScannerInput - The input type for the intelligentBillScanner function.
 * - IntelligentBillScannerOutput - The return type for the intelligentBillScanner function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const IntelligentBillScannerInputSchema = z.object({
  receiptPhotoDataUri: z
    .string()
    .describe(
      "A photo of a receipt, as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
    ),
});
export type IntelligentBillScannerInput = z.infer<
  typeof IntelligentBillScannerInputSchema
>;

const IntelligentBillScannerOutputSchema = z.object({
  totalAmount: z.number().describe('The total amount of the bill.'),
  lineItems: z
    .array(
      z.object({
        name: z.string().describe('The name of the item.'),
        amount: z.number().describe('The amount of the item.'),
      })
    )
    .describe('A list of individual line items with their names and amounts.'),
});
export type IntelligentBillScannerOutput = z.infer<
  typeof IntelligentBillScannerOutputSchema
>;

export async function intelligentBillScanner(
  input: IntelligentBillScannerInput
): Promise<IntelligentBillScannerOutput> {
  return intelligentBillScannerFlow(input);
}

const extractBillDetailsPrompt = ai.definePrompt({
  name: 'extractBillDetailsPrompt',
  input: {schema: IntelligentBillScannerInputSchema},
  output: {schema: IntelligentBillScannerOutputSchema},
  prompt: `You are an expert receipt OCR and data extraction agent. Your task is to accurately extract the total bill amount and all individual line items from the provided receipt image.

Return the data in the following JSON format:

json
{{json schema=IntelligentBillScannerOutputSchema}}

Receipt Photo: {{media url=receiptPhotoDataUri}}`,
});

const intelligentBillScannerFlow = ai.defineFlow(
  {
    name: 'intelligentBillScannerFlow',
    inputSchema: IntelligentBillScannerInputSchema,
    outputSchema: IntelligentBillScannerOutputSchema,
  },
  async input => {
    const {output} = await extractBillDetailsPrompt(input);
    return output!;
  }
);
