const { TimestreamWriteClient, WriteRecordsCommand } = require('@aws-sdk/client-timestream-write');

const timestream = new TimestreamWriteClient({ region: process.env.AWS_REGION });

exports.handler = async (event) => {
    console.log('Received IoT event:', JSON.stringify(event, null, 2));
    
    try {
        const { deviceId, sensorType, value, timestamp } = event;
        
        const params = {
            DatabaseName: process.env.TIMESTREAM_DB,
            TableName: process.env.TIMESTREAM_TABLE,
            Records: [{
                Dimensions: [
                    {
                        Name: 'DeviceId',
                        Value: deviceId,
                    },
                    {
                        Name: 'SensorType',
                        Value: sensorType,
                    },
                ],
                MeasureName: 'value',
                MeasureValue: value.toString(),
                MeasureValueType: 'DOUBLE',
                Time: timestamp ? timestamp.toString() : Date.now().toString(),
                TimeUnit: 'MILLISECONDS',
            }],
        };
        
        const command = new WriteRecordsCommand(params);
        const result = await timestream.send(command);
        
        console.log('Successfully wrote to Timestream:', result);
        
        return {
            statusCode: 200,
            body: JSON.stringify({ message: 'Data processed successfully' }),
        };
    } catch (error) {
        console.error('Error processing IoT data:', error);
        throw error;
    }
};