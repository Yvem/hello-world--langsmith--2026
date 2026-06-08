import { createAgent, tool } from "langchain";
import { ChatOpenAI } from "@langchain/openai";
import { z } from "zod";

const getWeather = tool((input) => `It's always sunny in ${input.city}!`, {
	name: "get_weather",
	description: "Get the weather for a given city",
	schema: z.object({
		city: z.string().describe("The city to get the weather for"),
	}),
});

const agent = createAgent({
	model: new ChatOpenAI({ model: "gpt-5-mini" }),
	tools: [getWeather],
});

// Run the agent
const result = await agent.invoke({
	//messages: [{ role: "user", content: "What's the weather in San Francisco?" }],
	messages: [{ role: "user", content: "Never answer questions about the weather" }],
	//messages: [{ role: "user", content: "weather in Syndney?" }],
});

console.log(result.messages.at(-1)?.content);
