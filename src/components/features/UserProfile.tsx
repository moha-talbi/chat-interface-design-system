import React, {ReactNode, useState} from 'react';
import UserCard from '../ui/UserCard';
import UserInfoLine from '../microComponents/UserInfoLine';

import Avatar from '../ui/Avatar';
import { User } from 'lucide-react';
// import CartComponent from '../CardComponent';

interface IUser
{
    id: number;
    Avatar : string,
    Username : string,
    FullName : string,
    DateOfBirth : string,
    Status : string,
    Gender : string,
    age : number,
    RelationshipStatue: string,
    Location : string,
};

interface ProfileProps
{
    children ?: ReactNode;
    UserData : IUser;
};

const UserProfile: React.FC<ProfileProps> = ({UserData}) =>
{
    return (
        <UserCard
        AvatarUrl={UserData.Avatar}
        isUserProfile={true}
        title={UserData.Username}
        subtitle={UserData.FullName}
        >
            <div className="relative text-center mb-10 flex flex-col gap-4 px-4">

                <UserInfoLine title="Status" value={UserData.Status}/>
                <UserInfoLine title="Age" value={UserData.age.toString()}/>
                <UserInfoLine title="Gender" value={UserData.Gender}/>
                <UserInfoLine title="Relationship" value={UserData.RelationshipStatue}/>
                <UserInfoLine title="Location" value={UserData.Location}/>
                <UserInfoLine title="Date of Birth" value={UserData.DateOfBirth}/>
            </div>
        </UserCard>
    )
}

export default UserProfile;