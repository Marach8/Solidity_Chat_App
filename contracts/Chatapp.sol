// SPDX-License-Identifier: UNLICENSED
pragma solidity ^0.8.28;

contract ChatApp{
    struct User{
        string userName;
        address[] friendsAddresses;
        bool doesExist;
    }

    struct Message{
        address sender;
        uint256 timestamp;
        string sentMessage;
    }

    struct Friend{
        address friendAddress;
        string username;
    }

    mapping(address => User) allUsers;
    mapping(bytes32 => Message[]) allMessages;
    mapping(address => mapping(address => bool)) friendships;

    address[] allUserAddresses;

    function userExists(address pubKey) public view returns(bool){
        return allUsers[pubKey].doesExist;
    }

    function createAccount(string calldata userName) external{
        require(userExists(msg.sender) == false, "User already exists with this information");
        require(bytes(userName).length > 0, "Name cannot be empty");

        allUsers[msg.sender] = User({
            userName: userName,
            friendsAddresses: new address[](0),
            doesExist: true
        });

        allUserAddresses.push(msg.sender);
    }

    function getAllUsers() external view returns (address[] memory) {
        return allUserAddresses;
    }

    function getUserName(address pubKey) external view returns (string memory){
        require(userExists(pubKey), "User with this name was not found");
        return allUsers[pubKey].userName;
    }

    function addNewFriend(address newFriendAdress) external{
        require(userExists(msg.sender), "You must be registered first to be able to add a friend");
        require(userExists(newFriendAdress), "The person you want to add as a friend is not registered!");
        require(msg.sender != newFriendAdress, "You cannot add yourself as your friend");
        require(!friendships[msg.sender][newFriendAdress], "This user is already in your friends list");

        allUsers[msg.sender].friendsAddresses.push(newFriendAdress);
        allUsers[newFriendAdress].friendsAddresses.push(msg.sender);

        friendships[msg.sender][newFriendAdress] = true;
        friendships[newFriendAdress][msg.sender] = true;
    }

    function getMyFriends() external view returns(Friend[] memory){
        User storage user = allUsers[msg.sender];
        address[] storage friendAddresses = user.friendsAddresses;

        Friend[] memory friends = new Friend[](friendAddresses.length);
        for(uint256 i = 0; i < friendAddresses.length; i++){
            address friendAddress = friendAddresses[i];
            friends[i] = Friend({
                friendAddress: friendAddress,
                username: allUsers[friendAddress].userName
            });
        }
        return friends;
    }

    function _getChatID(address person1, address person2) internal pure returns (bytes32){
        if(person1 < person2){
            return keccak256(abi.encodePacked(person1, person2));
        }
        else{
            return keccak256(abi.encodePacked(person2, person1));
        }
    }

    function sendMessage(address receiverAddress, string calldata message) external{
        require(bytes(message).length > 0, "Message cannot be empty");
        require(userExists(msg.sender), "You must be Autheticated to perform this action");
        require(userExists(receiverAddress), "Message receiver is not authenticated");
        require(friendships[msg.sender][receiverAddress], "You are not friends with this person");

        bytes32 chatID = _getChatID(msg.sender, receiverAddress);
        Message memory newMsg = Message({
            sender: msg.sender,
            timestamp: block.timestamp,
            sentMessage: message
        });

        allMessages[chatID].push(newMsg);
    }

    function readMessages(address friendAddress) external view returns(Message[] memory){
        bytes32 chatID = _getChatID(msg.sender, friendAddress);
        return allMessages[chatID];
    }
}
