import React from 'react';
import HomePage from '../pages/Home';
import MyCv from '../pages/myCV/MyCv';
import History from '../pages/history/History';
import Letters from '../pages/coverLetters/Letters';
import Subscriptions from '../pages/subscriptions/Subscriptions';
import Notifications from '../pages/notifications/Notifications';
import ProfileSettings from '../pages/profileSettings/ProfileSettings';
import MatchingTraining from '../pages/myTrainings/MatchingTraining';
import LikedTrainings from '../pages/myTrainings/LikedTrainings';
import JobInvitations from '../pages/myJobs/JobInvitations';
import MatchingJobs from '../pages/myJobs/MatchingJobs';
import SavedJobs from '../pages/myJobs/SavedJobs';
import LikedJobs from '../pages/myJobs/LikedJobs';
import CreateCV from '../pages/createCV/CreateCV';

export const routeList = [
    { path: 'user', element: <HomePage /> },
    { path: 'user/my-cv', element: <MyCv /> },
    { path: 'user/history', element: <History /> },
    { path: 'user/letters', element: <Letters /> },
    { path: 'user/matching-trainings', element: <MatchingTraining /> },
    { path: 'user/liked-trainings', element: <LikedTrainings /> },
    { path: 'user/subscriptions', element: <Subscriptions /> },
    { path: 'user/notifications', element: <Notifications /> },
    { path: 'user/settings', element: <ProfileSettings /> },
    { path: 'user/job-invitations', element: <JobInvitations /> },
    { path: 'user/matching-jobs', element: <MatchingJobs /> },
    { path: 'user/saved-jobs', element: <SavedJobs /> },
    { path: 'user/liked-jobs', element: <LikedJobs /> },
    { path: 'user/create-cv', element: <CreateCV /> }
];
