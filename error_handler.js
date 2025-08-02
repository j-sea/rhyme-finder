//---------
// Credits
//---------
//
// Code created by Jonathan Chan
// © Copyright 2018. All Rights Reserved.


//-------------------
// Internal Includes
//-------------------

const Tools = require('./tools');


module.exports =
{
    canHandle()
    {
        return true;
    },
    handle(handlerInput, error)
    {
        console.log(`Error handled: ${error.message}`);
        const errorStrings = handlerInput.attributesManager.requestAttributes().t('ERROR');

        let errorResponse = error.name;
        let responseString = null;

        for (let responseName in errorStrings)
        {
            if (errorStrings.hasOwnProperty(responseName))
            {
                if (errorResponse === responseName)
                {
                    responseString = errorStrings[responseName];
                    break;
                }
            }
        }

        if (responseString === null)
        {
            responseString = handlerInput.attributesManager.requestAttributes().t('UNKNOWN_ERROR');
        }

        return handlerInput.responseBuilder
            .speak(Tools.speakWithVariables(
                responseString,
                {
                    'skill_name': handlerInput.attributesManager.requestAttributes().t('SKILL_NAME')
                }))
            .reprompt(Tools.repromptWithVariables(
                responseString,
                {
                    'skill_name': handlerInput.attributesManager.requestAttributes().t('SKILL_NAME')
                }))
            .getResponse();
    }
};
