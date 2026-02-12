use anchor_lang::prelude::*;

declare_id!("GgveWEuGPmh1GqT6bgRKFqGoWsQxZyxxyc1TcMpKz2a9");

#[program]
pub mod heritage_voting {
    use super::*;

    /// Initialize a new voting poll for an NFT
    pub fn initialize_poll(
        ctx: Context<InitializePoll>,
        nft_mint: Pubkey,
        title: String,
        description: String,
    ) -> Result<()> {
        let poll = &mut ctx.accounts.poll;
        poll.nft_mint = nft_mint;
        poll.title = title;
        poll.description = description;
        poll.creator = ctx.accounts.creator.key();
        poll.created_at = Clock::get()?.unix_timestamp;
        poll.total_votes = 0;
        poll.is_active = true;

        Ok(())
    }

    /// Cast a vote on an NFT
    pub fn cast_vote(
        ctx: Context<CastVote>,
        vote_weight: u64,
    ) -> Result<()> {
        let vote_record = &mut ctx.accounts.vote_record;
        vote_record.voter = ctx.accounts.voter.key();
        vote_record.poll = ctx.accounts.poll.key();
        vote_record.weight = vote_weight;
        vote_record.timestamp = Clock::get()?.unix_timestamp;

        // Update poll vote count
        ctx.accounts.poll.total_votes += vote_weight;

        Ok(())
    }

    /// Close a voting poll
    pub fn close_poll(ctx: Context<ClosePoll>) -> Result<()> {
        require!(
            ctx.accounts.poll.creator == ctx.accounts.creator.key(),
            ErrorCode::Unauthorized
        );

        ctx.accounts.poll.is_active = false;

        Ok(())
    }
}

#[derive(Accounts)]
pub struct InitializePoll<'info> {
    #[account(init, payer = creator, space = 8 + 32 + 200 + 500 + 32 + 8 + 8 + 1)]
    pub poll: Account<'info, Poll>,
    #[account(mut)]
    pub creator: Signer<'info>,
    pub system_program: Program<'info, System>,
}

#[derive(Accounts)]
pub struct CastVote<'info> {
    #[account(init, payer = voter, space = 8 + 32 + 32 + 8 + 8)]
    pub vote_record: Account<'info, VoteRecord>,
    #[account(mut)]
    pub poll: Account<'info, Poll>,
    #[account(mut)]
    pub voter: Signer<'info>,
    pub system_program: Program<'info, System>,
}

#[derive(Accounts)]
pub struct ClosePoll<'info> {
    #[account(mut)]
    pub poll: Account<'info, Poll>,
    pub creator: Signer<'info>,
}

#[account]
pub struct Poll {
    pub nft_mint: Pubkey,
    pub title: String,
    pub description: String,
    pub creator: Pubkey,
    pub created_at: i64,
    pub total_votes: u64,
    pub is_active: bool,
}

#[account]
pub struct VoteRecord {
    pub voter: Pubkey,
    pub poll: Pubkey,
    pub weight: u64,
    pub timestamp: i64,
}

#[error_code]
pub enum ErrorCode {
    #[msg("You are not authorized to perform this action")]
    Unauthorized,
    #[msg("Poll is no longer active")]
    PollClosed,
}
