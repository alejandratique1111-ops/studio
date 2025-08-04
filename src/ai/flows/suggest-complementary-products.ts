// A Genkit flow that suggests complementary products based on the items in the shopping cart.

'use server';

/**
 * @fileOverview Suggests complementary products based on the items in the shopping cart.
 *
 * - suggestComplementaryProducts - A function that suggests complementary products based on the items in the shopping cart.
 * - SuggestComplementaryProductsInput - The input type for the suggestComplementaryProducts function.
 * - SuggestComplementaryProductsOutput - The return type for the suggestComplementaryProducts function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SuggestComplementaryProductsInputSchema = z.object({
  cartItems: z.array(
    z.object({
      name: z.string().describe('The name of the product.'),
      description: z.string().describe('The description of the product.'),
    })
  ).describe('The items currently in the shopping cart.'),
});
export type SuggestComplementaryProductsInput = z.infer<typeof SuggestComplementaryProductsInputSchema>;

const SuggestComplementaryProductsOutputSchema = z.object({
  suggestions: z.array(
    z.object({
      name: z.string().describe('The name of the suggested product.'),
      description: z.string().describe('The description of the suggested product.'),
    })
  ).describe('A list of complementary products.'),
});
export type SuggestComplementaryProductsOutput = z.infer<typeof SuggestComplementaryProductsOutputSchema>;

export async function suggestComplementaryProducts(input: SuggestComplementaryProductsInput): Promise<SuggestComplementaryProductsOutput> {
  return suggestComplementaryProductsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'suggestComplementaryProductsPrompt',
  input: {schema: SuggestComplementaryProductsInputSchema},
  output: {schema: SuggestComplementaryProductsOutputSchema},
  prompt: `You are an e-commerce expert specializing in suggesting complementary products to customers based on their current shopping cart.

  Given the following items in the cart, suggest other products that the customer might be interested in.
  Return the suggestions in JSON format.

  Cart Items:
  {{#each cartItems}}
  - Name: {{this.name}}, Description: {{this.description}}
  {{/each}}
  `,
});

const suggestComplementaryProductsFlow = ai.defineFlow(
  {
    name: 'suggestComplementaryProductsFlow',
    inputSchema: SuggestComplementaryProductsInputSchema,
    outputSchema: SuggestComplementaryProductsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
