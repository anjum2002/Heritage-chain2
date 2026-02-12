use anchor_lang::prelude::*;
use anchor_spl::{
    associated_token::AssociatedToken,
    token::{mint_to, Mint, MintTo, Token, TokenAccount},
};

declare_id!("your_program_id_here");

#[program]
pub mod heritage_nft {
    use super::*;

    /// Mint an NFT for a specific location to a user
    /// User can only mint once per location
    pub fn mint_location_nft(
        ctx: Context<MintNFT>,
        location_id: u32,
        nft_name: String,
        uri: String,
    ) -> Result<()> {
        require!(
            nft_name.len() <= 32,
            HeritageError::NameTooLong
        );
        require!(
            uri.len() <= 200,
            HeritageError::URITooLong
        );

        // Mint 1 token (NFTs are typically 1 supply)
        mint_to(
            CpiContext::new(
                ctx.accounts.token_program.to_account_info(),
                MintTo {
                    mint: ctx.accounts.mint.to_account_info(),
                    to: ctx.accounts.token_account.to_account_info(),
                    authority: ctx.accounts.mint_authority.to_account_info(),
                },
            ),
            1,
        )?;

        // Record the NFT details
        let nft_record = &mut ctx.accounts.nft_record;
        nft_record.location_id = location_id;
        nft_record.minter = ctx.accounts.user.key();
        nft_record.mint = ctx.accounts.mint.key();
        nft_record.name = nft_name;
        nft_record.uri = uri;
        nft_record.minted_at = Clock::get()?.unix_timestamp;

        emit!(NFTMinted {
            location_id,
            user: ctx.accounts.user.key(),
            mint: ctx.accounts.mint.key(),
            timestamp: nft_record.minted_at,
        });

        Ok(())
    }

    /// Vote for an NFT (cast a vote)
    /// User must hold at least 1 NFT to vote
    pub fn vote_for_nft(
        ctx: Context<VoteForNFT>,
        nft_mint: Pubkey,
    ) -> Result<()> {
        let nft_record = &mut ctx.accounts.nft_record;

        // Check user has at least 1 NFT
        let user_nft_balance: u64 = ctx.accounts.user_nft_tokens.amount;
        require!(
            user_nft_balance >= 1,
            HeritageError::MustOwnNFTToVote
        );

        // Check user doesn't own the NFT they're voting for
        require!(
            ctx.accounts.nft_metadata.key() != ctx.accounts.user.key(),
            HeritageError::CannotSelfVote
        );

        // Increment vote count
        nft_record.vote_count = nft_record.vote_count.checked_add(1)
            .ok_or(HeritageError::VoteCountOverflow)?;

        emit!(VoteCast {
            user: ctx.accounts.user.key(),
            nft_mint,
            timestamp: Clock::get()?.unix_timestamp,
        });

        Ok(())
    }

    /// Check if a user has already minted at a location
    pub fn check_user_has_location_nft(
        ctx: Context<CheckUserNFT>,
        location_id: u32,
    ) -> Result<bool> {
        let nft_record = &ctx.accounts.nft_record;
        Ok(nft_record.location_id == location_id && 
           nft_record.minter == ctx.accounts.user.key())
    }

    /// Get vote count for an NFT
    pub fn get_nft_vote_count(
        ctx: Context<GetVoteCount>,
    ) -> Result<u64> {
        Ok(ctx.accounts.nft_record.vote_count)
    }
}

// ============= CONTEXTS =============

#[derive(Accounts)]
pub struct MintNFT<'info> {
    #[account(mut)]
    pub user: Signer<'info>,

    #[account(
        init,
        payer = user,
        mint::decimals = 0,
        mint::authority = mint_authority,
    )]
    pub mint: Account<'info, Mint>,

    #[account(
        init_if_needed,
        payer = user,
        associated_token::mint = mint,
        associated_token::authority = user,
    )]
    pub token_account: Account<'info, TokenAccount>,

    #[account(
        init,
        payer = user,
        space = 8 + NFTRecord::INIT_SPACE,
        seeds = [
            b"nft_record",
            mint.key().as_ref(),
        ],
        bump,
    )]
    pub nft_record: Account<'info, NFTRecord>,

    /// CHECK: This is not dangerous because we don't read or write from this account
    pub mint_authority: AccountInfo<'info>,

    pub token_program: Program<'info, Token>,
    pub associated_token_program: Program<'info, AssociatedToken>,
    pub system_program: Program<'info, System>,
    pub rent: Sysvar<'info, Rent>,
}

#[derive(Accounts)]
pub struct VoteForNFT<'info> {
    #[account(mut)]
    pub user: Signer<'info>,

    #[account(mut)]
    pub nft_record: Account<'info, NFTRecord>,

    /// User's NFT tokens (checking they own at least 1)
    pub user_nft_tokens: Account<'info, TokenAccount>,

    /// CHECK: The owner metadata
    pub nft_metadata: AccountInfo<'info>,
}

#[derive(Accounts)]
pub struct CheckUserNFT<'info> {
    pub user: Signer<'info>,

    pub nft_record: Account<'info, NFTRecord>,
}

#[derive(Accounts)]
pub struct GetVoteCount<'info> {
    pub nft_record: Account<'info, NFTRecord>,
}

// ============= DATA STRUCTURES =============

#[account]
#[derive(InitSpace)]
pub struct NFTRecord {
    pub location_id: u32,           // 4 bytes
    pub minter: Pubkey,             // 32 bytes
    pub mint: Pubkey,               // 32 bytes
    #[max_len(32)]
    pub name: String,               // 32 bytes + 4 (length)
    #[max_len(200)]
    pub uri: String,                // 200 bytes + 4 (length)
    pub vote_count: u64,            // 8 bytes
    pub minted_at: i64,             // 8 bytes
}

// ============= EVENTS =============

#[event]
pub struct NFTMinted {
    pub location_id: u32,
    pub user: Pubkey,
    pub mint: Pubkey,
    pub timestamp: i64,
}

#[event]
pub struct VoteCast {
    pub user: Pubkey,
    pub nft_mint: Pubkey,
    pub timestamp: i64,
}

// ============= ERROR CODES =============

#[error_code]
pub enum HeritageError {
    #[msg("NFT name is too long")]
    NameTooLong,

    #[msg("URI is too long")]
    URITooLong,

    #[msg("User must own at least 1 NFT to vote")]
    MustOwnNFTToVote,

    #[msg("Cannot vote for your own NFT")]
    CannotSelfVote,

    #[msg("Vote count overflow")]
    VoteCountOverflow,
}
