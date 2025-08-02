//---------
// Credits
//---------
//
// Code created by Jonathan Chan
// © Copyright 2018. All Rights Reserved.


//-------------------
// External Includes
//-------------------

const https = require('https');


module.exports =
{
    //----------------------------------------------------
    // Promise for performing an HTTP GET or POST request
    //----------------------------------------------------
    httpsGet: (postOptions, onEndHandler) =>
    {
        return new Promise(
            (resolve, reject) =>
            {
                const req = https.request(
                    postOptions,
                    (res) =>
                    {
                        res.setEncoding('utf8');
                        let returnData = '';

                        if (res.statusCode < 200 || res.statusCode >= 300) {
                            return reject(new Error(`${res.statusCode}: ${res.req.getHeader('host')} ${res.req.path}`));
                        }

                        res.on(
                            'data',
                            (chunk) =>
                            {
                                returnData += chunk;
                            }
                        );

                        res.on(
                            'end',
                            () =>
                            {
                                onEndHandler(returnData, resolve);
                            }
                        );

                        res.on(
                            'error',
                            (error) =>
                            {
                                reject(error);
                            }
                        );
                    }
                );

                req.on('error', (err) =>
                {
                    reject(err);
                });

                req.end();
            }
        );
    },

    //--------------------------------------------------------------------
    // Promise for saving persistent data to the DynamoDB Table upon exit
    //--------------------------------------------------------------------
    saveAndQuit: (handlerInput) =>
    {
        return new Promise(
            (resolve, reject) =>
            {
                const { attributesManager, responseBuilder } = handlerInput;

                attributesManager.setPersistentAttributes(attributesManager.getSessionAttributes().persistent);
                attributesManager.getPersistentAttributes()
                    .then((attributes) => {
                        return attributesManager.savePersistentAttributes();
                    })
                    .then(() => {
                        resolve(responseBuilder.getResponse());
                    })
                    .catch((error) => {
                        reject(error);
                    });
            }
        );
    }
};
