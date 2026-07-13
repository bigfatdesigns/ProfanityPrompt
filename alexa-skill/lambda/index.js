const Alexa = require("ask-sdk-core");

const API_BASE_URL = (process.env.API_BASE_URL || "https://creative-cursing-api.onrender.com").replace(/\/$/, "");

async function fetchPhrase() {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 5000);

  try {
    const response = await fetch(`${API_BASE_URL}/phrase`, {
      method: "GET",
      signal: controller.signal,
      headers: {
        Accept: "application/json"
      }
    });

    if (!response.ok) {
      throw new Error(`Phrase API failed: ${response.status}`);
    }

    const data = await response.json();
    if (!data || !data.phrase || typeof data.phrase !== "string") {
      throw new Error("Phrase API returned invalid payload.");
    }

    return data.phrase;
  } finally {
    clearTimeout(timeout);
  }
}

const LaunchRequestHandler = {
  canHandle(handlerInput) {
    return Alexa.getRequestType(handlerInput.requestEnvelope) === "LaunchRequest";
  },
  handle(handlerInput) {
    const speakOutput = "Welcome to Creative Cursing. Say, give me a creative curse.";

    return handlerInput.responseBuilder
      .speak(speakOutput)
      .reprompt("Say, give me a creative curse.")
      .getResponse();
  }
};

const CreativeCurseIntentHandler = {
  canHandle(handlerInput) {
    return (
      Alexa.getRequestType(handlerInput.requestEnvelope) === "IntentRequest" &&
      Alexa.getIntentName(handlerInput.requestEnvelope) === "CreativeCurseIntent"
    );
  },
  async handle(handlerInput) {
    try {
      const phrase = await fetchPhrase();
      const speakOutput = `Here is your creative curse: ${phrase}. Want another?`;

      return handlerInput.responseBuilder
        .speak(speakOutput)
        .reprompt("Say, give me another.")
        .getResponse();
    } catch (error) {
      console.error("Error fetching phrase:", error);
      const speakOutput = "I had trouble reaching the phrase service. Please try again in a moment.";

      return handlerInput.responseBuilder
        .speak(speakOutput)
        .reprompt("Try saying, give me a creative curse.")
        .getResponse();
    }
  }
};

const HelpIntentHandler = {
  canHandle(handlerInput) {
    return (
      Alexa.getRequestType(handlerInput.requestEnvelope) === "IntentRequest" &&
      Alexa.getIntentName(handlerInput.requestEnvelope) === "AMAZON.HelpIntent"
    );
  },
  handle(handlerInput) {
    const speakOutput = "You can say, give me a creative curse, and I will generate one for you.";

    return handlerInput.responseBuilder
      .speak(speakOutput)
      .reprompt("Try saying, give me a creative curse.")
      .getResponse();
  }
};

const CancelAndStopIntentHandler = {
  canHandle(handlerInput) {
    return (
      Alexa.getRequestType(handlerInput.requestEnvelope) === "IntentRequest" &&
      (Alexa.getIntentName(handlerInput.requestEnvelope) === "AMAZON.CancelIntent" ||
        Alexa.getIntentName(handlerInput.requestEnvelope) === "AMAZON.StopIntent")
    );
  },
  handle(handlerInput) {
    return handlerInput.responseBuilder.speak("Goodbye.").getResponse();
  }
};

const FallbackIntentHandler = {
  canHandle(handlerInput) {
    return (
      Alexa.getRequestType(handlerInput.requestEnvelope) === "IntentRequest" &&
      Alexa.getIntentName(handlerInput.requestEnvelope) === "AMAZON.FallbackIntent"
    );
  },
  handle(handlerInput) {
    const speakOutput = "I did not catch that. Try saying, give me a creative curse.";

    return handlerInput.responseBuilder
      .speak(speakOutput)
      .reprompt("Say, give me a creative curse.")
      .getResponse();
  }
};

const SessionEndedRequestHandler = {
  canHandle(handlerInput) {
    return Alexa.getRequestType(handlerInput.requestEnvelope) === "SessionEndedRequest";
  },
  handle(handlerInput) {
    console.log("Session ended:", JSON.stringify(handlerInput.requestEnvelope));
    return handlerInput.responseBuilder.getResponse();
  }
};

const ErrorHandler = {
  canHandle() {
    return true;
  },
  handle(handlerInput, error) {
    console.error("Unhandled error:", error);

    return handlerInput.responseBuilder
      .speak("Sorry, I had trouble doing what you asked. Please try again.")
      .reprompt("Please try again.")
      .getResponse();
  }
};

exports.handler = Alexa.SkillBuilders.custom()
  .addRequestHandlers(
    LaunchRequestHandler,
    CreativeCurseIntentHandler,
    HelpIntentHandler,
    CancelAndStopIntentHandler,
    FallbackIntentHandler,
    SessionEndedRequestHandler
  )
  .addErrorHandlers(ErrorHandler)
  .lambda();
