//---------
// Credits
//---------
//
// Code created by Jonathan Chan
// © Copyright 2018. All Rights Reserved.


module.exports =
{
    translation:
    {
        SKILL_NAME: 'Rhyme Finder',
        LAUNCH:
        {
            FIRST:
            {
                speak: '<prosody rate="fast">You can use [skill_name] to find perfect or near rhymes for over <say-as interpret-as="cardinal">550,000</say-as> words using the powerful Datamuse word-finding engine. Just ask [skill_name] to find a rhyme for your word to get started, or ask me for help if you want to know more ways to use this skill!</prosody> What would you like to do?',
                reprompt: [
                    'What do you want [skill_name] to do?',
                    'What would you like [skill_name] to do?',
                    'What do you want [skill_name] to do now?'
                ]
            },
            MAIN:
            {
                speak:
                [
                    'What rhymes can [skill_name] assist with?',
                    'Ask [skill_name] to rhyme something!',
                    'Give [skill_name] something to rhyme with!',
                    'What would you like [skill_name] to rhyme?',
                    '[skill_name] can rhyme a lot of things. Try me!'
                ],
                reprompt: [
                    'What do you want [skill_name] to do?',
                    'What would you like [skill_name] to do?',
                    'What do you want [skill_name] to do now?'
                ]
            }
        },
        MAIN_ACTION:
        {
            REPROMPT:
            {
                speak:
                [
                    'What now?',
                    'What\'s next?',
                    'What do you want to do now?'
                ]
            },
            DONT_KNOW:
            {
                speak: [
                    'I admit you stumped me! [reprompt]',
                    'Oh. That\'s surprising! I don\'t actually know! [reprompt]',
                    'Derp, you got me! I don\'t have a good answer for that. [reprompt]'
                ]
            },
            NO_ADDITIONAL_RESULTS:
            {
                speak: [
                    'There are no additional results. [reprompt]',
                    'I\'m out of ideas for that. [reprompt]',
                    'There\'s no more. [reprompt]',
                    'I don\'t have any more. [reprompt]',
                    'You\'re asking me to squeeze rhymes from a stone. [reprompt]'
                ]
            },
            REACHED_END_OF_LIST:
            {
                speak: [
                    'There are no next results. There are previous results though. [reprompt]',
                    'There aren\'t any next results, but I could go back to the previous results. [reprompt]',
                    'I\'m all out of rhymes. I could go back to previous results though! [reprompt]',
                    'We\'re at the end of the list. [reprompt]'
                ]
            },
            REACHED_BEGINNING_OF_LIST:
            {
                speak: [
                    'There are no previous results. There are next results though. [reprompt]',
                    'There aren\'t any previous results, but there are more results. [reprompt]',
                    'I\'m all out of rhymes. I could go to the next results though! [reprompt]',
                    'We\'re back at the beginning of the list. [reprompt]'
                ]
            },
            SINGLE:
            {
                speak:
                [
                    '"[rhyme]" spelled "[spelling]".<break time="1s" /> [reprompt]',
                    'How about "[rhyme]" spelled "[spelling]".<break time="1s" /> [reprompt]',
                    'What about "[rhyme]" spelled "[spelling]".<break time="1s" /> [reprompt]'
                ]
            },
            LIST:
            {
                speak:
                [
                    '"[rhymes]."<break time="1s" /> [reprompt]',
                    'How about "[rhymes]."<break time="1s" /> [reprompt]',
                    'What about "[rhymes]."<break time="1s" /> [reprompt]'
                ]
            },
            UNHANDLED:
            {
                speak:
                [
                    'Sorry. I didn\'t understand you. Could you rephrase that or give me a word to rhyme?',
                    'I\'m not sure what you mean. Could you say it a different way or give me a word to rhyme?'
                ],
                reprompt: 'You can ask me to find a rhyme for a word, or ask for help to hear other options! [reprompt]'
            },
            PEANUT:
            {
                speak: 'Anybody want a peanut?<break time="1s" /> Just kidding! I don\'t have any. [reprompt]',
                reprompt: 'You can ask me to find a rhyme for a word, or ask for help to hear other options! [reprompt]'
            }
        },
        HELP_ACTION:
        {
            ENTRY_TOPIC_PROMPT:
            {
                speak: [
                    'I can help with finding a rhyme or list of rhymes, finding rhymes by syllable, finding near rhymes, and navigating results. I can also tell you about how I find rhymes. What\'s up?',
                    'I\'m able to help with finding a rhyme or list of rhymes, finding rhymes by syllable, finding near rhymes, and navigating results. I can also tell you about how I find rhymes. What can I help with?',
                    'I know how to help find a rhyme or list of rhymes, find rhymes by syllable, find near rhymes, and navigate results. I can also tell you about how [skill_name] works. What topic would you like help with?'
                ]
            },
            TOPIC_PROMPT:
            {
                speak:
                [
                    'Can I help with something else?',
                    'Would you like help with something else?',
                    'Something else you need help with?'
                ]
            },
            CONTINUE_TOPIC_PROMPT:
            {
                speak:
                [
                    'Okay! What do you need help with?',
                    'Great! What would you like help with?',
                    'Cool! What can I help with?',
                    'Awesome! What can I help you with?'
                ],
                reprompt:
                [
                    'What do you need help with?',
                    'What would you like help with?',
                    'What can I help with?',
                    'What can I help you with?'
                ]
            },
            EXIT_TOPIC_PROMPT:
            {
                speak:
                [
                    'Okay! What would you like to rhyme now?',
                    'Great! What rhyme is next?',
                    'Cool! Need another rhyme?'
                ],
                reprompt: 'You can ask me to find a rhyme for a word, or ask for help to hear other options! [reprompt]'
            },
            TOPIC_RESPONSE:
            {
                RHYME:
                {
                    speak:
                    [
                        'All you have to do is ask me to get a rhyme for your word, and I\'ll give you a single randomly-selected rhyme. [topic_prompt]',
                        'Just ask me to find a rhyme for your word, and I\'ll give you a single randomly-selected rhyme. [topic_prompt]',
                        'Tell me to rhyme with your word, and I\'ll give you a single randomly-selected rhyme. [topic_prompt]'
                    ],
                    reprompt: '[topic_prompt]'
                },
                LIST_OF_RHYMES:
                {
                    speak:
                    [
                        'All you have to do is ask me to get rhymes for your word, and I\'ll give you a list of randomly-selected rhymes. [topic_prompt]',
                        'Just ask me to find rhymes for your word, and I\'ll give you a list of randomly-selected rhymes. [topic_prompt]',
                        'Tell me to list rhymes for your word, and I\'ll give you a list of randomly-selected rhymes. [topic_prompt]'
                    ],
                    reprompt: '[topic_prompt]'
                },
                SYLLABLE:
                {
                    speak:
                    [
                        'All you have to do is ask me to find you a rhyme or rhymes with a specified number of syllables from one to ten, and I\'ll give you results that have that number of syllables. [topic_prompt]',
                        'Just ask me to find you a rhyme or rhymes with a specified number of syllables from one to ten, and I\'ll give you results that have that number of syllables. [topic_prompt]',
                        'Tell me to find you a rhyme or rhymes with a specified number of syllables from one to ten, and I\'ll give you results that have that number of syllables. [topic_prompt]'
                    ],
                    reprompt: '[topic_prompt]'
                },
                NEAR:
                {
                    speak:
                    [
                        'If you can\'t find a perfect rhyme, you can ask me to get a near rhyme of your word, and I\'ll give you results that are approximate or <emphasis level="strong">slant</emphasis> rhymes. [topic_prompt]',
                        'If you can\'t find a perfect rhyme, you can tell me to get a slant rhyme of your word, and I\'ll give you results that are approximate or <emphasis level="strong">slant</emphasis> rhymes. [topic_prompt]'
                    ],
                    reprompt: '[topic_prompt]'
                },
                NAVIGATING_RESULTS:
                {
                    speak:
                    [
                        'You can ask for previous or more results after I successfully find a rhyme or list of rhymes for you. [topic_prompt]',
                        'You can ask for next or last rhymes after I find a rhyme or list of rhymes for you. [topic_prompt]',
                        'You can ask to go back or forward in results after I get you a rhyme or list of rhymes. [topic_prompt]'
                    ],
                    reprompt: '[topic_prompt]'
                },
                ABOUT:
                {
                    speak: 'I locate rhymes using the publically-available Datamuse word-finding engine, and I was taught how by Weird Spirit, a small multimedia studio in Seattle, Washington. Weird Spirit is not affiliated with Datamuse or its creators. [topic_prompt]',
                    reprompt: '[topic_prompt]'
                }
            },
            TOPIC_UNHANDLED:
            {
                speak: [
                    'Sorry. I\'m not sure how to help with that. I can go back to [skill_name], or help you with using the skill. What would you like to do?',
                    'Sorry. I don\'t know if I can help you with that. I can go back to [skill_name], or help you with using the skill. What would you like to do?'
                ],
                reprompt: 'I can go back to [skill_name], or help you with using the skill. What would you like to do?'
            }
        },
        QUIT:
        {
            speak:
            [
                'Have a good one! Ask for [skill_name] any time!',
                'See you next rhyme!',
                'Take care and remember [skill_name] is always ready to help!'
            ]
        },
        ERROR:
        {
            ALREADY_IN_OPERATION:
            {
                speak: '[skill_name] is working on it, and with luck it will be done by the end of this sentence!'
            },
            BRIDGE_UNREACHABLE:
            {
                speak: 'Hmmm. Having some problems with that one. Is there something else I can help with?'
            },
            ENDPOINT_BUSY:
            {
                speak: 'Sorry. I was multitasking for a moment there. What had you asked me to do?'
            },
            ENDPOINT_LOW_POWER:
            {
                speak: 'I\'m feeling pretty low energy. Might need to recharge a bit before I do that.'
            },
            ENDPOINT_UNREACHABLE:
            {
                speak: 'Hmmm. Having some problems with that one. Is there something else I can help with?'
            },
            // EXPIRED_AUTHORIZATION_CREDENTIAL:
            // {
            //     speak: ''
            // },
            FIRMWARE_OUT_OF_DATE:
            {
                speak: 'This firmware is ancient! Until this is up to date, would you like me to do something else?'
            },
            HARDWARE_MALFUNCTION:
            {
                speak: 'This hardware is all wonky. I don\'t know what to do. Please help.'
            },
            INTERNAL_ERROR:
            {
                speak: 'Hmmm. Having some problems with that one. Is there something else I can help with?'
            },
            // INVALID_AUTHORIZATION_CREDENTIAL:
            // {
            //     speak: ''
            // },
            INVALID_DIRECTIVE:
            {
                speak: 'I\'m not sure what you want me to do. Could you rephrase that?'
            },
            // INVALID_VALUE:
            // {
            //     speak: ''
            // },
            NO_SUCH_ENDPOINT:
            {
                speak: 'Hmmm. Having some problems with that one. Is there something else I can help with?'
            },
            // NOT_SUPPORTED_IN_CURRENT_MODE:
            // {
            //     speak: ''
            // },
            // NOT_IN_OPERATION:
            // {
            //     speak: ''
            // },
            // POWER_LEVEL_NOT_SUPPORTED:
            // {
            //     speak: ''
            // },
            RATE_LIMIT_EXCEEDED:
            {
                speak: 'I\'m overloaded with requests at the moment. Give me a second and try again.'
            },
            // TEMPERATURE_VALUE_OUT_OF_RANGE:
            // {
            //     speak: ''
            // },
            // VALUE_OUT_OF_RANGE:
            // {
            //     speak: ''
            // }
        },
        UNKNOWN_ERROR:
        {
            speak: 'Sorry. Something went wrong. Could you repeat that?',
            reprompt: 'You can ask me to find a rhyme for a word, or ask for help to hear other options! What now?'
        }
    }
};
