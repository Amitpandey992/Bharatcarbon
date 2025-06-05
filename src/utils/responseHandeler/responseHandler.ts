/* eslint-disable max-len */
/* eslint-disable no-console */
import {message} from 'antd';
import axios from 'axios';

const handleApiCall = async <T>(apiCall: () => Promise<T>): Promise<T | null> => {
    try {
        const response = await apiCall();

        return response;
    } catch (error: any) {
        if (axios.isAxiosError(error)) {
            if (error.response) {
                console.log('Error response:', error.response.data);
                console.log('Error status:', error.response.status);
                void message.error(error.response.data.message || 'Failed to complete the request');
                throw error.response.data;
            } else if (error.request) {
                console.log('Error request:', error.request);
                void message.error('No response received from the server');
                throw new Error('No response received from the server');
            }
        } else {
            console.log('Error message:', error.message);
            void message.error('Error setting up the request');
            throw new Error('Error setting up the request');
        }

        return null;
    }
};

export default handleApiCall;









// {
//     "status": "success",
//         "message": "Chart data found successfully",
//             "data": {
//                     "_id": "6744270269c032bec7afc7fa",
//                     "campaignName": "Campaign One",
//                     "frameworkTitle": "IFRS",
//                     "campaignType": [
//                                     "internal": [
//                                                 "pillars": [
//                                                             {
//                                                                 "_id": "6740392bf85d7b0d109bca10",
//                                                                 "pillarTitle": "Governance",
//                                                                 "kpis": [
//                                                                             {
//                                                                                 "_id": "67403be1e9cf308f254f663c",
//                                                                                 "kpiTitle": "Performance Management Improvement Suggestions Index",
//                                                                                 "pillarId": "674039a3f85d7b0d109bca1c",
//                                                                                 "internalRating": 4.3,
//                                                                                 "externalRating": 3.2,
//                                                                                 "raduis": 10,
//                                                                             },
//                                                                         ],
//                                                             },
//                                                             {
//                                                                 "_id": "6740392bf85d7b0d109bca10",
//                                                                 "pillarTitle": "Governance",
//                                                                 "kpis": [
//                                                                             {
//                                                                                 "_id": "67403be1e9cf308f254f663c",
//                                                                                 "kpiTitle": "Performance Management Improvement Suggestions Index",
//                                                                                 "pillarId": "674039a3f85d7b0d109bca1c",
//                                                                                 "internalRating": 4.3,
//                                                                                 "externalRating": 3.2,
//                                                                                 "raduis": 10,
//                                                                             },
//                                                                         ],
//                                                             },
//                                                             {
//                                                                 "_id": "6740392bf85d7b0d109bca10",
//                                                                 "pillarTitle": "Governance",
//                                                                 "kpis": [
//                                                                             {
//                                                                                 "_id": "67403be1e9cf308f254f663c",
//                                                                                 "kpiTitle": "Performance Management Improvement Suggestions Index",
//                                                                                 "pillarId": "674039a3f85d7b0d109bca1c",
//                                                                                 "internalRating": 4.3,
//                                                                                 "externalRating": 3.2,
//                                                                                 "raduis": 10,
//                                                                             },
//                                                                         ],
//                                                             },
//                                                             ],
//                                                 ],
//                                     "external":       
// }