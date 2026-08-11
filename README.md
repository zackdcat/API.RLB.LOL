# API.RLB.LOL
A fork of RLB.LOL for accsessing the API.

## API Routes
/leaderboard -- Get the current RLB leaderboard.
/user/count -- Get the total number of registered users.
/user/:username -- Get public information about a user.
/token/price -- Get the current token price.
/token/total -- Get the total number of tokens.

## Rate Limiting
To ensure the stability and security of API.RLB.LOL there is a maximum of **60 requests per minute**, approximatly 1 per second. I am aware that this will limit the potential but this system is in place to prevent the abusal of the site.

### Credits
Built and maintained by [zackdcat](https://github.com/zackdcat).
