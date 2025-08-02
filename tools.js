//---------
// Credits
//---------
//
// Code created by Jonathan Chan
// © Copyright 2018. All Rights Reserved.


//----------------------
// Local-File Functions
//----------------------

// Determine if a given variable is an object
const isObject = (o, strict = true) =>
{
    if (typeof o === 'undefined' || o === null)
    {
        return false;
    }

    const instanceOfObject = o instanceof Object;
    const typeOfObject = typeof o === 'object';
    const constructorUndefined = o.constructor === undefined;
    const constructorObject = o.constructor === Object;
    const typeOfConstructorObject = typeof o.constructor === 'function';

    let r;
    if (strict === true)
    {
        r = (instanceOfObject || typeOfObject) && (constructorUndefined || constructorObject);
    }
    else
    {
        r = (constructorUndefined || typeOfConstructorObject);
    }

    return r;
};

// Get a random value a passed-in array (or return a passed-in string)
const getRandomValue = (array) =>
{
    if (typeof array !== 'undefined' && array !== null)
    {
        if (typeof array === 'string')
        {
            return array;
        }
        else if (array.constructor === Array)
        {
            if (array.length !== 0)
            {
                return array[Math.floor(Math.random() * array.length)];
            }
        }
    }

    return null;
};

module.exports =
{
    //------------------------------------------------
    // Returns a shuffled copy of the passed-in array
    //------------------------------------------------
    shuffle: (array) =>
    {
        array = array.slice();

        var currentIndex = array.length, temporaryValue, randomIndex;

        // While there remain elements to shuffle...
        while (0 !== currentIndex)
        {
            // Pick a remaining element...
            randomIndex = Math.floor(Math.random() * currentIndex);
            currentIndex -= 1;

            // And swap it with the current element.
            temporaryValue = array[currentIndex];
            array[currentIndex] = array[randomIndex];
            array[randomIndex] = temporaryValue;
        }

        return array;
    },

    //----------------------------------------------------------------------
    // Pulls the correct Speak string out of the provided object of strings
    //----------------------------------------------------------------------
    speak: (strings) =>
    {
        if (isObject(strings)
            && strings.hasOwnProperty('speak'))
        {
            return getRandomValue(strings.speak);
        }

        return 'Hm. I forgot what I was going to speak. If you know what\'s happening, let me know.';
    },

    //----------------------------------------------------------
    // Like "speak" except takes variables to fill in templates
    //----------------------------------------------------------
    speakWithVariables: (strings, variables) =>
    {
        if (isObject(strings)
            && strings.hasOwnProperty('speak'))
        {
            if (isObject(variables))
            {
                let speechOutput = getRandomValue(strings.speak);
                for (let key in variables)
                {
                    if (variables.hasOwnProperty(key))
                    {
                        speechOutput = speechOutput.replace(new RegExp('\\[' + key + '\\]', 'gi'), variables[key]);
                    }
                }

                return speechOutput;
            }
        }

        return 'Hm. I forgot what I was going to speak. If you know what\'s happening, let me know.';
    },

    //-------------------------------------------------------------------------
    // Pulls the correct Reprompt string out of the provided object of strings
    //-------------------------------------------------------------------------
    reprompt: (strings) =>
    {
        if (isObject(strings))
        {
            if (strings.hasOwnProperty('reprompt'))
            {
                return getRandomValue(strings.reprompt);
            }
            else if (strings.hasOwnProperty('speak'))
            {
                return getRandomValue(strings.speak);
            }
        }

        return 'Hm. I forgot what I was going to reprompt. If you know what\'s happening, let me know.';
    },

    //-------------------------------------------------------------
    // Like "reprompt" except takes variables to fill in templates
    //-------------------------------------------------------------
    repromptWithVariables: (strings, variables) =>
    {
        if (isObject(strings))
        {
            if (isObject(variables))
            {
                let repromptOutput = '';
                if (strings.hasOwnProperty('reprompt'))
                {
                    repromptOutput = getRandomValue(strings.reprompt);
                }
                else if (strings.hasOwnProperty('speak'))
                {
                    repromptOutput = getRandomValue(strings.speak);
                }

                if (repromptOutput !== '')
                {
                    for (let key in variables)
                    {
                        if (variables.hasOwnProperty(key))
                        {
                            repromptOutput = repromptOutput.replace(new RegExp('\\[' + key + '\\]', 'gi'), variables[key]);
                        }
                    }

                    return repromptOutput;
                }
            }
        }

        return 'Hm. I forgot what I was going to reprompt. If you know what\'s happening, let me know.';
    }
};
