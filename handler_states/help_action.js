//---------
// Credits
//---------
//
// Code created by Jonathan Chan
// © Copyright 2018. All Rights Reserved.


//-------------------
// Internal Includes
//-------------------

const Tools = require('../tools');


module.exports =
{
    canHandle(handlerInput)
    {
        const sessionAttributes = handlerInput.attributesManager.getSessionAttributes();

        return (sessionAttributes.helpActive);
    },

    handle(handlerInput)
    {
        const { request } = handlerInput.requestEnvelope;
        const requestAttributes = handlerInput.attributesManager.getRequestAttributes();

        if (request.type === 'IntentRequest')
        {
            const { intent } = request;

            if (intent.name === 'AMAZON.PreviousIntent'
                || intent.name === 'AMAZON.CancelIntent'
                || intent.name === 'AMAZON.NoIntent')
            {
                const sessionAttributes = handlerInput.attributesManager.getSessionAttributes();
                sessionAttributes.helpActive = false;

                // Go back to the main action prompt
                const exitHelpStrings = requestAttributes.t('HELP_ACTION')['EXIT_TOPIC_PROMPT'];
                return handlerInput.responseBuilder
                    .speak(Tools.speak(exitHelpStrings))
                    .reprompt(Tools.reprompt(exitHelpStrings))
                    .getResponse();
            }
            else if (intent.name === 'AMAZON.StopIntent')
            {
                return handlerInput.attributesManager.getRequestAttributes().quitSkill();
            }
            else if (intent.name === 'AMAZON.YesIntent')
            {
                const continueHelpStrings = requestAttributes.t('HELP_ACTION')['CONTINUE_TOPIC_PROMPT'];
                return handlerInput.responseBuilder
                    .speak(Tools.speak(continueHelpStrings))
                    .reprompt(Tools.reprompt(continueHelpStrings))
                    .getResponse();
            }
            else if (intent.name === 'AMAZON.HelpIntent')
            {
                const entryTopicPromptStrings = requestAttributes.t('HELP_ACTION')['ENTRY_TOPIC_PROMPT'];
                return handlerInput.responseBuilder
                    .speak(Tools.speakWithVariables(
                        entryTopicPromptStrings,
                        {
                            'skill_name': requestAttributes.t('SKILL_NAME')
                        }))
                    .reprompt(Tools.repromptWithVariables(
                        entryTopicPromptStrings,
                        {
                            'skill_name': requestAttributes.t('SKILL_NAME')
                        }))
                    .getResponse();
            }
            else
            {
                const topicResponseStrings = requestAttributes.t('HELP_ACTION')['TOPIC_RESPONSE'];
                const topicPromptStrings = requestAttributes.t('HELP_ACTION')['TOPIC_PROMPT'];

                if (intent.name === 'HelpTopicRhymeIntent')
                {
                    return handlerInput.responseBuilder
                        .speak(Tools.speakWithVariables(
                            topicResponseStrings['RHYME'],
                            {
                                'topic_prompt': Tools.speak(topicPromptStrings)
                            }))
                        .reprompt(Tools.repromptWithVariables(
                            topicResponseStrings['RHYME'],
                            {
                                'topic_prompt': Tools.reprompt(topicPromptStrings)
                            }))
                        .getResponse();
                }
                else if (intent.name === 'HelpTopicListOfRhymesIntent')
                {
                    return handlerInput.responseBuilder
                        .speak(Tools.speakWithVariables(
                            topicResponseStrings['LIST_OF_RHYMES'],
                            {
                                'topic_prompt': Tools.speak(topicPromptStrings)
                            }))
                        .reprompt(Tools.repromptWithVariables(
                            topicResponseStrings['LIST_OF_RHYMES'],
                            {
                                'topic_prompt': Tools.reprompt(topicPromptStrings)
                            }))
                        .getResponse();
                }
                else if (intent.name === 'HelpTopicSyllableIntent')
                {
                    return handlerInput.responseBuilder
                        .speak(Tools.speakWithVariables(
                            topicResponseStrings['SYLLABLE'],
                            {
                                'topic_prompt': Tools.speak(topicPromptStrings)
                            }))
                        .reprompt(Tools.repromptWithVariables(
                            topicResponseStrings['SYLLABLE'],
                            {
                                'topic_prompt': Tools.reprompt(topicPromptStrings)
                            }))
                        .getResponse();
                }
                else if (intent.name === 'HelpTopicNearIntent')
                {
                    return handlerInput.responseBuilder
                        .speak(Tools.speakWithVariables(
                            topicResponseStrings['NEAR'],
                            {
                                'topic_prompt': Tools.speak(topicPromptStrings)
                            }))
                        .reprompt(Tools.repromptWithVariables(
                            topicResponseStrings['NEAR'],
                            {
                                'topic_prompt': Tools.reprompt(topicPromptStrings)
                            }))
                        .getResponse();
                }
                else if (intent.name === 'HelpTopicNavigatingResultsIntent')
                {
                    return handlerInput.responseBuilder
                        .speak(Tools.speakWithVariables(
                            topicResponseStrings['NAVIGATING_RESULTS'],
                            {
                                'topic_prompt': Tools.speak(topicPromptStrings)
                            }))
                        .reprompt(Tools.repromptWithVariables(
                            topicResponseStrings['NAVIGATING_RESULTS'],
                            {
                                'topic_prompt': Tools.reprompt(topicPromptStrings)
                            }))
                        .getResponse();
                }
                else if (intent.name === 'HelpTopicAboutIntent')
                {
                    return handlerInput.responseBuilder
                        .speak(Tools.speakWithVariables(
                            topicResponseStrings['ABOUT'],
                            {
                                'topic_prompt': Tools.speak(topicPromptStrings)
                            }))
                        .reprompt(Tools.repromptWithVariables(
                            topicResponseStrings['ABOUT'],
                            {
                                'topic_prompt': Tools.reprompt(topicPromptStrings)
                            }))
                        .getResponse();
                }
            }
        }

        const topicUnhandledStrings = requestAttributes.t('HELP_ACTION')['TOPIC_UNHANDLED'];
        return handlerInput.responseBuilder
            .speak(Tools.speakWithVariables(
                topicUnhandledStrings,
                {
                    'skill_name': requestAttributes.t('SKILL_NAME')
                }))
            .reprompt(Tools.repromptWithVariables(
                topicUnhandledStrings,
                {
                    'skill_name': requestAttributes.t('SKILL_NAME')
                }))
            .getResponse();
    }
};
