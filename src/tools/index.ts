import type {z} from 'zod';
import * as downdetector from './downdetector.js';

export type ToolModule = {
	tool: {
		name: string;
		description: string;
	};
	schema: z.ZodObject;
	handler: (args: any) => Promise<{content: {type: 'text'; text: string}[]}>;
};

export const tools: Record<string, ToolModule> = {
	downdetector,
};
