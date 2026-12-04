import { Routes } from '@angular/router';
import { ConferenceList } from './Components/conference-list/conference-list';
import { UserProfile } from './Components/user-profile/user-profile';
import { FriendsList } from './Components/friends-list/friends-list';
import { Notifications } from './Components/notifications/notifications';
import { Errorpage } from './Components/errorpage/errorpage';

export const routes: Routes = [
  { path: '', component: ConferenceList },
  { path: 'conferences', component: ConferenceList },
  { path: 'profil', component: UserProfile },
  { path: 'amis', component: FriendsList },
  { path: 'notifications', component: Notifications },
  { path: '**', component: Errorpage },
];