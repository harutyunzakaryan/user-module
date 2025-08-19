import React, { useEffect } from 'react';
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
import Preview from '../pages/preview/Preview';
import { Navigate } from 'react-router-dom';

const isAuthenticated = true; // hardcoded flag

const RedirectToLogin: React.FC = () => {
    location.replace('https://staff.am/login');
    return null;
};

export const routeList = [
    { path: 'user', element: isAuthenticated ? <Navigate to="create-cv" replace /> : <RedirectToLogin /> },
    { path: 'user/my-cv', element: isAuthenticated ? <MyCv /> : <RedirectToLogin /> },
    { path: 'user/preview', element: <Preview /> },
    { path: 'user/history', element: isAuthenticated ? <History /> : <RedirectToLogin /> },
    { path: 'user/letters', element: isAuthenticated ? <Letters /> : <RedirectToLogin /> },
    { path: 'user/matching-trainings', element: isAuthenticated ? <MatchingTraining /> : <RedirectToLogin /> },
    { path: 'user/liked-trainings', element: isAuthenticated ? <LikedTrainings /> : <RedirectToLogin /> },
    { path: 'user/subscriptions', element: isAuthenticated ? <Subscriptions /> : <RedirectToLogin /> },
    { path: 'user/notifications', element: isAuthenticated ? <Notifications /> : <RedirectToLogin /> },
    { path: 'user/settings', element: isAuthenticated ? <ProfileSettings /> : <RedirectToLogin /> },
    { path: 'user/job-invitations', element: isAuthenticated ? <JobInvitations /> : <RedirectToLogin /> },
    { path: 'user/matching-jobs', element: isAuthenticated ? <MatchingJobs /> : <RedirectToLogin /> },
    { path: 'user/saved-jobs', element: isAuthenticated ? <SavedJobs /> : <RedirectToLogin /> },
    { path: 'user/liked-jobs', element: isAuthenticated ? <LikedJobs /> : <RedirectToLogin /> },
    { path: 'user/create-cv', element: isAuthenticated ? <CreateCV /> : <RedirectToLogin /> },
];
