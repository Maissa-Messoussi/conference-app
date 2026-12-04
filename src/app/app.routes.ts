import { Routes } from '@angular/router';
import { ConferenceList } from './Components/conference-list/conference-list';
import { UserProfile } from './Components/user-profile/user-profile';
import { FriendsList } from './Components/friends-list/friends-list';
import { Notifications } from './Components/notifications/notifications';
import { Errorpage } from './Components/errorpage/errorpage';
import { InscriptionConference } from './Components/inscription-conference/inscription-conference';

export const routes: Routes = [
  { path: '', redirectTo: 'conferences', pathMatch: 'full' },
  {
    path: 'conferences',
    component: ConferenceList,
    children: [
      // Figure 3 : chargé dans le <router-outlet> de ConferenceList
      { path: 'inscription/:id/:title', component: InscriptionConference },
    ],
  },
  // Figure 2 : chargé dans le <router-outlet> de App
  { path: 'inscription/:id/:title', component: InscriptionConference },
  { path: 'profil', component: UserProfile },
  { path: 'amis', component: FriendsList },
  { path: 'notifications', component: Notifications },
  { path: '**', component: Errorpage },
];