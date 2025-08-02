//---------
// Credits
//---------
//
// Code created by Jonathan Chan
// © Copyright 2018. All Rights Reserved.


//-------------------
// External Includes
//-------------------

const i18n = require('i18next');
const sprintf = require('i18next-sprintf-postprocessor');


//-------------------
// Internal Includes
//-------------------

const Tools = require('./tools');
const LanguageStrings = require('./language_strings');


module.exports =
{
    //--------------------------------------------------------------
    // Hook to import "quitSkill" function globally when applicable
    //--------------------------------------------------------------
    quitTrigger: () =>
    {
        return {
            process(handlerInput)
            {
                const { request } = handlerInput.requestEnvelope;

                if (request.type === 'IntentRequest')
                {
                    const { intent } = request;

                    if (intent.name === 'AMAZON.CancelIntent'
                        || intent.name === 'AMAZON.StopIntent')
                    {
                        const requestAttributes = handlerInput.attributesManager.getRequestAttributes();

                        requestAttributes.quitSkill = () =>
                        {
                            const quitStrings = requestAttributes.t('QUIT');

                            return handlerInput.responseBuilder
                                .speak(Tools.speakWithVariables(
                                    quitStrings,
                                    {
                                        'skill_name': requestAttributes.t('SKILL_NAME')
                                    }))
                                .getResponse();
                        };
                    }
                }
            }
        };
    },

    //--------------------------------------------------------------
    // Hook to import "startHelp" function globally when applicable
    //--------------------------------------------------------------
    helpTrigger: () =>
    {
        return {
            process(handlerInput)
            {
                const { request } = handlerInput.requestEnvelope;

                if (request.type === 'IntentRequest')
                {
                    const { intent } = request;

                    if (intent.name === 'AMAZON.HelpIntent')
                    {
                        const requestAttributes = handlerInput.attributesManager.getRequestAttributes();

                        requestAttributes.startHelp = () =>
                        {
                            const sessionAttributes = handlerInput.attributesManager.getSessionAttributes();
                            const helpEntryStrings = requestAttributes.t('HELP_ACTION')['ENTRY_TOPIC_PROMPT'];

                            sessionAttributes.helpActive = true;

                            return handlerInput.responseBuilder
                                .speak(Tools.speakWithVariables(
                                    helpEntryStrings,
                                    {
                                        'skill_name': requestAttributes.t('SKILL_NAME')
                                    }))
                                .reprompt(Tools.repromptWithVariables(
                                    helpEntryStrings,
                                    {
                                        'skill_name': requestAttributes.t('SKILL_NAME')
                                    }))
                                .getResponse();
                        };
                    }
                }
            }
        };
    },

    //-----------------------------------------------
    // Hook to import "t" function into all requests
    //-----------------------------------------------
    localization: () =>
    {
        return {
            process(handlerInput)
            {
                const localizationClient = i18n.use(sprintf).init(
                    {
                        lng: handlerInput.requestEnvelope.request.locale,
                        overloadTranslationOptionHandler: sprintf.overloadTranslationOptionHandler,
                        resources: LanguageStrings,
                        returnObjects: true
                    }
                );

                const requestAttributes = handlerInput.attributesManager.getRequestAttributes();

                requestAttributes.t = (...args) =>
                {
                    return localizationClient.t(...args);
                };
            }
        };
    }
};
