#!/bin/bash

# GitHub Push Script for Animated Analytics Dashboard
# Usage: ./push_to_github.sh <github-repo-url>

set -e

GREEN='\033[0;32m'
BLUE='\033[0;34m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

echo -e "${BLUE}╔══════════════════════════════════════════════════════════════╗${NC}"
echo -e "${BLUE}║${NC}  ${GREEN}🚀 GitHub Push Script - Animated Analytics Dashboard${NC}     ${BLUE}║${NC}"
echo -e "${BLUE}╚══════════════════════════════════════════════════════════════╝${NC}"
echo ""

# Check if repo URL provided
if [ -z "$1" ]; then
    echo -e "${YELLOW}⚠️  No GitHub repository URL provided${NC}"
    echo ""
    echo "Usage: ./push_to_github.sh <github-repo-url>"
    echo "Example: ./push_to_github.sh https://github.com/username/repo-name.git"
    echo ""
    echo "Or provide it interactively:"
    read -p "Enter GitHub repository URL: " REPO_URL
else
    REPO_URL="$1"
fi

echo -e "${BLUE}📋 Step 1: Checking Git status...${NC}"

# Initialize git if needed
if [ ! -d ".git" ]; then
    echo -e "${YELLOW}  Initializing Git repository...${NC}"
    git init
fi

# Check if remote exists
if git remote get-url origin > /dev/null 2>&1; then
    echo -e "${YELLOW}  Remote 'origin' already exists${NC}"
    read -p "  Do you want to update it? (y/n): " UPDATE_REMOTE
    if [ "$UPDATE_REMOTE" = "y" ] || [ "$UPDATE_REMOTE" = "Y" ]; then
        git remote set-url origin "$REPO_URL"
        echo -e "${GREEN}  ✅ Remote updated${NC}"
    fi
else
    echo -e "${YELLOW}  Adding remote repository...${NC}"
    git remote add origin "$REPO_URL"
    echo -e "${GREEN}  ✅ Remote added${NC}"
fi

echo ""
echo -e "${BLUE}📋 Step 2: Checking files...${NC}"

# Check for uncommitted changes
if [ -z "$(git status --porcelain)" ]; then
    echo -e "${YELLOW}  No changes to commit${NC}"
    read -p "  Do you want to proceed with push? (y/n): " PROCEED
    if [ "$PROCEED" != "y" ] && [ "$PROCEED" != "Y" ]; then
        echo "  Exiting..."
        exit 0
    fi
else
    echo -e "${YELLOW}  Staging all files...${NC}"
    git add .
    echo -e "${GREEN}  ✅ Files staged${NC}"
    
    echo ""
    echo -e "${BLUE}📋 Step 3: Creating commit...${NC}"
    
    COMMIT_MSG="Initial commit: Animated Analytics Dashboard

- React frontend with Framer Motion animations
- Spring Boot backend with JWT authentication
- H2 database configuration
- Complete UI with charts and analytics
- Dark/Light theme support
- Responsive design
- Production-ready codebase"
    
    git commit -m "$COMMIT_MSG"
    echo -e "${GREEN}  ✅ Commit created${NC}"
fi

echo ""
echo -e "${BLUE}📋 Step 4: Setting branch to main...${NC}"
git branch -M main
echo -e "${GREEN}  ✅ Branch set to main${NC}"

echo ""
echo -e "${BLUE}📋 Step 5: Pushing to GitHub...${NC}"
echo -e "${YELLOW}  This may take a moment...${NC}"

if git push -u origin main; then
    echo ""
    echo -e "${GREEN}╔══════════════════════════════════════════════════════════════╗${NC}"
    echo -e "${GREEN}║${NC}                                                              ${GREEN}║${NC}"
    echo -e "${GREEN}║${NC}           ${BLUE}✅ SUCCESSFULLY PUSHED TO GITHUB!${NC}                ${GREEN}║${NC}"
    echo -e "${GREEN}║${NC}                                                              ${GREEN}║${NC}"
    echo -e "${GREEN}╚══════════════════════════════════════════════════════════════╝${NC}"
    echo ""
    echo -e "${BLUE}Repository URL:${NC} $REPO_URL"
    echo ""
    echo -e "${YELLOW}Next steps:${NC}"
    echo "  1. Visit your repository on GitHub"
    echo "  2. Add a description and topics"
    echo "  3. Consider adding a LICENSE file"
    echo "  4. Update README with deployment instructions"
    echo ""
else
    echo ""
    echo -e "${YELLOW}⚠️  Push failed. Common issues:${NC}"
    echo "  - Repository doesn't exist on GitHub"
    echo "  - Authentication required (use GitHub CLI or SSH keys)"
    echo "  - Network issues"
    echo ""
    echo -e "${BLUE}Try:${NC}"
    echo "  - Create the repository on GitHub first"
    echo "  - Use: gh auth login (if using GitHub CLI)"
    echo "  - Or set up SSH keys"
    exit 1
fi

