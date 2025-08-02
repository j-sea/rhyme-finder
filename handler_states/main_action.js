//---------
// Credits
//---------
//
// Code created by Jonathan Chan
// © Copyright 2018. All Rights Reserved.

//-------------------
// Internal Includes
//-------------------

const HandlerStates = require('../enums/handler_states');
const RhymeTypes = require('../enums/rhyme_types');
const RhymeModes = require('../enums/rhyme_modes');
const Promises = require('../promises');
const Tools = require('../tools');


//-------------------
// Setup Information
//-------------------

const DatamuseStrings = {
    WORD: 'word',
    SYLLABLES: 'numSyllables'
};
const LookupWordSpaceReplace = new RegExp('( )', 'gi');
const DatamuseOptions = (LookupWord, RhymeMode = RhymeModes.NORMAL) =>
{
    const rhymeModeString = (RhymeMode === RhymeModes.NEAR) ? 'rel_nry' : 'rel_rhy';

    return {
        host: 'api.datamuse.com',
        path: `/words?${rhymeModeString}=${encodeURIComponent(LookupWord.replace(LookupWordSpaceReplace, '+'))}&md=s`,
        method: 'GET',
    };
};

const GetRhymeIntentName = 'GetRhymeIntent';
const ListRhymesIntent = 'ListRhymesIntent';
const GetSyllableRhymeIntentName = {
    pre: 'Get',
    post: 'SyllableRhymeIntent'
};
const ListSyllableRhymesIntentName = {
    pre: 'List',
    post: 'SyllableRhymesIntent'
};

const GetNearRhymeIntentName = 'GetNearRhymeIntent';
const ListNearRhymesIntent = 'ListNearRhymesIntent';
const GetSyllableNearRhymeIntentName = {
    pre: 'Get',
    post: 'SyllableNearRhymeIntent'
};
const ListSyllableNearRhymesIntentName = {
    pre: 'List',
    post: 'SyllableNearRhymesIntent'
};

const SyllableNumbers = [
    'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine', 'Ten'
];
const AlexaSlotNames = {
    LOOKUP_WORD: 'LookupWord'
};
const ListResultsPerPage = 5;


//------------
// Logic Code
//------------

module.exports =
{
    canHandle(handlerInput)
    {
        const sessionAttributes = handlerInput.attributesManager.getSessionAttributes();

        return (sessionAttributes.currentState === HandlerStates.MAIN_ACTION);
    },

    handle(handlerInput)
    {
        const { request } = handlerInput.requestEnvelope;

        if (request.type === 'IntentRequest')
        {
            const { intent } = request;

            const isRhymeIntent = (intent.name === GetRhymeIntentName
                || intent.name === ListRhymesIntent
                || intent.name.indexOf(GetSyllableRhymeIntentName.post) > -1
                || intent.name.indexOf(ListSyllableRhymesIntentName.post) > -1);

            const isNearRhymeIntent = (intent.name === GetNearRhymeIntentName
                || intent.name === ListNearRhymesIntent
                || intent.name.indexOf(GetSyllableNearRhymeIntentName.post) > -1
                || intent.name.indexOf(ListSyllableNearRhymesIntentName.post) > -1);

            if (isRhymeIntent || isNearRhymeIntent)
            {
                const sessionAttributes = handlerInput.attributesManager.getSessionAttributes();
                let numberOfSyllables = 1;

                if (intent.name === GetRhymeIntentName
                    || intent.name === GetNearRhymeIntentName)
                {
                    sessionAttributes.currentRhymeType = RhymeTypes.SINGLE;
                }
                else if (intent.name === ListRhymesIntent
                    || intent.name === ListNearRhymesIntent)
                {
                    sessionAttributes.currentRhymeType = RhymeTypes.LIST;
                }
                else if (intent.name.indexOf(GetSyllableRhymeIntentName.post) > -1
                    || intent.name.indexOf(GetSyllableNearRhymeIntentName.post) > -1)
                {
                    sessionAttributes.currentRhymeType = RhymeTypes.SINGLE_WITH_SYLLABLES;
                    for (let i = 0, iSize = SyllableNumbers.length; i < iSize; ++i)
                    {
                        if (intent.name === GetSyllableRhymeIntentName.pre + SyllableNumbers[i] + GetSyllableRhymeIntentName.post
                            || intent.name === GetSyllableNearRhymeIntentName.pre + SyllableNumbers[i] + GetSyllableNearRhymeIntentName.post)
                        {
                            numberOfSyllables = i + 1;
                            break;
                        }
                    }
                }
                else if (intent.name.indexOf(ListSyllableRhymesIntentName.post) > -1
                    || intent.name.indexOf(ListSyllableNearRhymesIntentName.post) > -1)
                {
                    sessionAttributes.currentRhymeType = RhymeTypes.LIST_WITH_SYLLABLES;
                    for (let i = 0, iSize = SyllableNumbers.length; i < iSize; ++i)
                    {
                        if (intent.name === ListSyllableRhymesIntentName.pre + SyllableNumbers[i] + ListSyllableRhymesIntentName.post
                            || intent.name === ListSyllableNearRhymesIntentName.pre + SyllableNumbers[i] + ListSyllableNearRhymesIntentName.post)
                        {
                            numberOfSyllables = i + 1;
                            break;
                        }
                    }
                }

                const rhymeMode = (isNearRhymeIntent) ? RhymeModes.NEAR : RhymeModes.NORMAL;
                return Promises
                    .httpsGet(
                        DatamuseOptions(intent.slots[AlexaSlotNames.LOOKUP_WORD].value, rhymeMode),
                        (returnData, resolve) =>
                        {
                            const sessionAttributes = handlerInput.attributesManager.getSessionAttributes();
                            const requestAttributes = handlerInput.attributesManager.getRequestAttributes();
                            const arrayOfWordObjects = JSON.parse(returnData);
                            const mainActionStrings = requestAttributes.t('MAIN_ACTION');

                            sessionAttributes.rhymeResults = Tools.shuffle(arrayOfWordObjects);
                            sessionAttributes.currentResultIndex = 0;

                            if (sessionAttributes.currentRhymeType === RhymeTypes.SINGLE_WITH_SYLLABLES)
                            {
                                sessionAttributes.rhymeResults = sessionAttributes.rhymeResults.filter(wordObject => wordObject[DatamuseStrings.SYLLABLES] == numberOfSyllables);
                                sessionAttributes.currentRhymeType = RhymeTypes.SINGLE;
                            }
                            else if (sessionAttributes.currentRhymeType === RhymeTypes.LIST_WITH_SYLLABLES)
                            {
                                sessionAttributes.rhymeResults = sessionAttributes.rhymeResults.filter(wordObject => wordObject[DatamuseStrings.SYLLABLES] == numberOfSyllables);
                                sessionAttributes.currentRhymeType = RhymeTypes.LIST;
                            }

                            // No rhymes found
                            if (sessionAttributes.rhymeResults.length === 0)
                            {
                                resolve(
                                    handlerInput.responseBuilder
                                        .speak(Tools.speakWithVariables(
                                            mainActionStrings['DONT_KNOW'],
                                            {
                                                reprompt: Tools.speak(mainActionStrings['REPROMPT'])
                                            }
                                        ))
                                        .reprompt(Tools.reprompt(mainActionStrings['REPROMPT']))
                                        .getResponse()
                                );
                            }
                            // One or more rhymes found
                            else
                            {
                                if (sessionAttributes.currentRhymeType === RhymeTypes.SINGLE)
                                {
                                    const foundRhyme = sessionAttributes.rhymeResults[sessionAttributes.currentResultIndex][DatamuseStrings.WORD];

                                    resolve(
                                        handlerInput.responseBuilder
                                            .speak(Tools.speakWithVariables(
                                                mainActionStrings['SINGLE'],
                                                {
                                                    rhyme: foundRhyme,
                                                    spelling: foundRhyme.split('').join(','),
                                                    reprompt: Tools.speak(mainActionStrings['REPROMPT'])
                                                }
                                            ))
                                            .reprompt(Tools.reprompt(mainActionStrings['REPROMPT']))
                                            .getResponse()
                                    );
                                }
                                else if (sessionAttributes.currentRhymeType === RhymeTypes.LIST)
                                {
                                    let foundRhymes = [];
                                    for (let i = sessionAttributes.currentResultIndex * ListResultsPerPage, iSize = i + ListResultsPerPage;
                                        i < iSize && i < sessionAttributes.rhymeResults.length;
                                        ++i)
                                    {
                                        foundRhymes.push(sessionAttributes.rhymeResults[i][DatamuseStrings.WORD]);
                                    }
                                    foundRhymes = foundRhymes.join(', ');

                                    resolve(
                                        handlerInput.responseBuilder
                                            .speak(Tools.speakWithVariables(
                                                mainActionStrings['LIST'],
                                                {
                                                    rhymes: foundRhymes,
                                                    reprompt: Tools.speak(mainActionStrings['REPROMPT'])
                                                }
                                            ))
                                            .reprompt(Tools.reprompt(mainActionStrings['REPROMPT']))
                                            .getResponse()
                                    );
                                }
                            }
                        }
                    );
            }
            else if (intent.name === 'AMAZON.NextIntent')
            {
                const sessionAttributes = handlerInput.attributesManager.getSessionAttributes();
                const requestAttributes = handlerInput.attributesManager.getRequestAttributes();
                const mainActionStrings = requestAttributes.t('MAIN_ACTION');

                // If there is a potential for a next word
                if (sessionAttributes.rhymeResults.length > 1)
                {
                    // If we have a next single result
                    if (sessionAttributes.currentRhymeType === RhymeTypes.SINGLE
                        && sessionAttributes.currentResultIndex + 1 < sessionAttributes.rhymeResults.length)
                    {
                        // Increment the current index to the new valid index
                        sessionAttributes.currentResultIndex++;

                        const foundRhyme = sessionAttributes.rhymeResults[sessionAttributes.currentResultIndex][DatamuseStrings.WORD];

                        // Speak the next word and prompt for next action
                        return handlerInput.responseBuilder
                            .speak(Tools.speakWithVariables(
                                mainActionStrings['SINGLE'],
                                {
                                    rhyme: foundRhyme,
                                    spelling: foundRhyme.split('').join(','),
                                    reprompt: Tools.speak(mainActionStrings['REPROMPT'])
                                }
                            ))
                            .reprompt(Tools.reprompt(mainActionStrings['REPROMPT']))
                            .getResponse();
                    }
                    else if (sessionAttributes.currentRhymeType === RhymeTypes.LIST
                        && (sessionAttributes.currentResultIndex + 1) * ListResultsPerPage < sessionAttributes.rhymeResults.length)
                    {
                        // Increment the current index to the new valid index
                        sessionAttributes.currentResultIndex++;

                        let foundRhymes = [];
                        for (let i = sessionAttributes.currentResultIndex * ListResultsPerPage, iSize = i + ListResultsPerPage;
                            i < iSize && i < sessionAttributes.rhymeResults.length;
                            ++i)
                        {
                            foundRhymes.push(sessionAttributes.rhymeResults[i][DatamuseStrings.WORD]);
                        }
                        foundRhymes = foundRhymes.join(', ');

                        return handlerInput.responseBuilder
                            .speak(Tools.speakWithVariables(
                                mainActionStrings['LIST'],
                                {
                                    rhymes: foundRhymes,
                                    reprompt: Tools.speak(mainActionStrings['REPROMPT'])
                                }
                            ))
                            .reprompt(Tools.reprompt(mainActionStrings['REPROMPT']))
                            .getResponse();
                    }
                    // If the next index is equal to the words amount (i.e. invalid)
                    else
                    {
                        // Inform that there are no more next results, but you can go back to previous ones
                        return handlerInput.responseBuilder
                            .speak(Tools.speakWithVariables(
                                mainActionStrings['REACHED_END_OF_LIST'],
                                {
                                    reprompt: Tools.speak(mainActionStrings['REPROMPT'])
                                }
                            ))
                            .reprompt(Tools.reprompt(mainActionStrings['REPROMPT']))
                            .getResponse();
                    }
                }
                // If there is zero or one word
                else
                {
                    // Inform that there are no additional results
                    return handlerInput.responseBuilder
                        .speak(Tools.speakWithVariables(
                            mainActionStrings['NO_ADDITIONAL_RESULTS'],
                            {
                                reprompt: Tools.speak(mainActionStrings['REPROMPT'])
                            }
                        ))
                        .reprompt(Tools.reprompt(mainActionStrings['REPROMPT']))
                        .getResponse();
                }
            }
            else if (intent.name === 'AMAZON.PreviousIntent')
            {
                const sessionAttributes = handlerInput.attributesManager.getSessionAttributes();
                const requestAttributes = handlerInput.attributesManager.getRequestAttributes();
                const mainActionStrings = requestAttributes.t('MAIN_ACTION');

                // If there is a potential for a previous word
                if (sessionAttributes.rhymeResults.length > 1)
                {
                    // If the previous index would be a valid index
                    if (sessionAttributes.currentResultIndex - 1 >= 0)
                    {
                        // Decrement the current index to the new valid index
                        sessionAttributes.currentResultIndex--;

                        if (sessionAttributes.currentRhymeType === RhymeTypes.SINGLE)
                        {
                            const foundRhyme = sessionAttributes.rhymeResults[sessionAttributes.currentResultIndex][DatamuseStrings.WORD];

                            // Speak the previous word and prompt for next action
                            return handlerInput.responseBuilder
                                .speak(Tools.speakWithVariables(
                                    mainActionStrings['SINGLE'],
                                    {
                                        rhyme: foundRhyme,
                                        spelling: foundRhyme.split('').join(','),
                                        reprompt: Tools.speak(mainActionStrings['REPROMPT'])
                                    }
                                ))
                                .reprompt(Tools.reprompt(mainActionStrings['REPROMPT']))
                                .getResponse();
                        }
                        else if (sessionAttributes.currentRhymeType === RhymeTypes.LIST)
                        {
                            let foundRhymes = [];
                            for (let i = sessionAttributes.currentResultIndex * ListResultsPerPage, iSize = i + ListResultsPerPage;
                                i < iSize && i < sessionAttributes.rhymeResults.length;
                                ++i)
                            {
                                foundRhymes.push(sessionAttributes.rhymeResults[i][DatamuseStrings.WORD]);
                            }
                            foundRhymes = foundRhymes.join(', ');

                            return handlerInput.responseBuilder
                                .speak(Tools.speakWithVariables(
                                    mainActionStrings['LIST'],
                                    {
                                        rhymes: foundRhymes,
                                        reprompt: Tools.speak(mainActionStrings['REPROMPT'])
                                    }
                                ))
                                .reprompt(Tools.reprompt(mainActionStrings['REPROMPT']))
                                .getResponse();
                        }
                    }
                    // If the previous index is negative (i.e. invalid)
                    else
                    {
                        // Inform that there are no more previous results, but you can go back to next ones
                        return handlerInput.responseBuilder
                            .speak(Tools.speakWithVariables(
                                mainActionStrings['REACHED_BEGINNING_OF_LIST'],
                                {
                                    reprompt: Tools.speak(mainActionStrings['REPROMPT'])
                                }
                            ))
                            .reprompt(Tools.reprompt(mainActionStrings['REPROMPT']))
                            .getResponse();
                    }
                }
                // If there is zero or one word
                else
                {
                    // Inform that there are no additional results
                    return handlerInput.responseBuilder
                        .speak(Tools.speakWithVariables(
                            mainActionStrings['NO_ADDITIONAL_RESULTS'],
                            {
                                reprompt: Tools.speak(mainActionStrings['REPROMPT'])
                            }
                        ))
                        .reprompt(Tools.reprompt(mainActionStrings['REPROMPT']))
                        .getResponse();
                }
            }
            else if (intent.name === 'AMAZON.CancelIntent'
                || intent.name === 'AMAZON.StopIntent')
            {
                const requestAttributes = handlerInput.attributesManager.getRequestAttributes();

                return requestAttributes.quitSkill();
            }
            else if (intent.name === 'AMAZON.HelpIntent')
            {
                const requestAttributes = handlerInput.attributesManager.getRequestAttributes();

                return requestAttributes.startHelp();
            }
            else if (intent.name === 'PBEasterIntent')
            {
                const requestAttributes = handlerInput.attributesManager.getRequestAttributes();
                const mainActionStrings = requestAttributes.t('MAIN_ACTION');

                return handlerInput.responseBuilder
                    .speak(Tools.speakWithVariables(
                        mainActionStrings['PEANUT'],
                        {
                            reprompt: Tools.speak(mainActionStrings['REPROMPT'])
                        }
                    ))
                    .reprompt(Tools.reprompt(mainActionStrings['REPROMPT']))
                    .getResponse();
            }
        }

        const requestAttributes = handlerInput.attributesManager.getRequestAttributes();

        const mainActionStrings = requestAttributes.t('MAIN_ACTION');
        return handlerInput.responseBuilder
            .speak(Tools.speak(mainActionStrings['UNHANDLED']))
            .reprompt(Tools.repromptWithVariables(
                mainActionStrings['UNHANDLED'],
                {
                    reprompt: Tools.speak(mainActionStrings['REPROMPT'])
                }))
            .getResponse();
    }
};
