//---------
// Credits
//---------
//
// Code created by Jonathan Chan
// © Copyright 2018. All Rights Reserved.


//-------------------
// External Includes
//-------------------

const Alexa = require('ask-sdk');


//-------------------
// Internal Includes
//-------------------

const HandlerStates = require('./enums/handler_states');
const Promises = require('./promises');
const RequestInterceptors = require('./request_interceptors');
const RhymeTypes = require('./enums/rhyme_types');
const Tools = require('./tools');


//-------------------
// Setup Information
//-------------------

const DynamoDBTableName = 'RhymeFinderUsers';


//---------------------------
// Alexa Skill Intents Setup
//---------------------------

// This handler is entered only at the launch of the skill
const LaunchRequest =
{
    canHandle(handlerInput)
    {
        return handlerInput.requestEnvelope.request.type === 'LaunchRequest';
    },

    async handle(handlerInput)
    {
        const { attributesManager } = handlerInput;
        const sessionAttributes = attributesManager.getSessionAttributes();
        const requestAttributes = attributesManager.getRequestAttributes();
        const launchStrings = requestAttributes.t('LAUNCH');

        //-----------------------------
        // Persistent Attributes Setup
        //-----------------------------
        sessionAttributes.persistent = await attributesManager.getPersistentAttributes() || {};
        if (!sessionAttributes.persistent.hasOwnProperty('firstRun'))
        {
            sessionAttributes.persistent.firstRun = true;
        }
        else
        {
            sessionAttributes.persistent.firstRun = false;
        }

        //--------------------------
        // Session Attributes Setup
        //--------------------------
        sessionAttributes.currentState = HandlerStates.MAIN_ACTION;
        sessionAttributes.currentRhymeType = RhymeTypes.NONE;
        sessionAttributes.helpActive = false;
        sessionAttributes.rhymeResults = [];
        sessionAttributes.currentResultIndex = 0;

        //------------------------
        // First-Time Session Run
        //------------------------
        if (sessionAttributes.persistent.firstRun)
        {
            return handlerInput.responseBuilder
                .speak(Tools.speakWithVariables(
                    launchStrings['FIRST'],
                    {
                        'skill_name': requestAttributes.t('SKILL_NAME')
                    }))
                .reprompt(Tools.repromptWithVariables(
                    launchStrings['FIRST'],
                    {
                        'skill_name': requestAttributes.t('SKILL_NAME')
                    }))
                .getResponse();
        }

        //--------------------
        // Normal Session Run
        //--------------------
        else
        {
            return handlerInput.responseBuilder
                .speak(Tools.speakWithVariables(
                    launchStrings['MAIN'],
                    {
                        'skill_name': requestAttributes.t('SKILL_NAME')
                    }))
                .reprompt(Tools.repromptWithVariables(
                    launchStrings['MAIN'],
                    {
                        'skill_name': requestAttributes.t('SKILL_NAME')
                    }))
                .getResponse();
        }
    }
};

// This handler is entered only when the skill exits
const SessionEndedRequest =
{
    canHandle(handlerInput)
    {
        return handlerInput.requestEnvelope.request.type === 'SessionEndedRequest';
    },
    handle(handlerInput)
    {
        // You cannot return any response here since we're exiting.
        return Promises.saveAndQuit(handlerInput);
    }
};


//----------------------------
// Alexa Skill Initialization
//----------------------------

const SkillBuilder = Alexa.SkillBuilders.standard()
    .addRequestHandlers(
        LaunchRequest,
        SessionEndedRequest,
        require('./handler_states/help_action'),
        require('./handler_states/main_action')
    )
    .addRequestInterceptors(
        RequestInterceptors.localization(),
        RequestInterceptors.helpTrigger(),
        RequestInterceptors.quitTrigger()
    )
    .addErrorHandlers(
        require('./error_handler')
    )
    .withTableName(DynamoDBTableName)
    .withAutoCreateTable(true);

exports.handler = SkillBuilder.lambda();
