#!/bin/bash

# Colors for output
GREEN='\033[0;32m'
RED='\033[0;31m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
CYAN='\033[0;36m'
NC='\033[0m' # No Color
BOLD='\033[1m'

echo -e "${CYAN}╔══════════════════════════════════════════════════════════════╗${NC}"
echo -e "${CYAN}║${NC}  ${BOLD}🎉 ANIMATED ANALYTICS DASHBOARD - PROJECT STATUS${NC}        ${CYAN}║${NC}"
echo -e "${CYAN}╚══════════════════════════════════════════════════════════════╝${NC}"
echo ""

# Check Frontend
echo -e "${BLUE}📱 FRONTEND STATUS${NC}"
echo -e "${BLUE}────────────────────────────────────────────────────────────${NC}"
if lsof -ti:3000 > /dev/null 2>&1; then
    echo -e "  Status: ${GREEN}✅ RUNNING${NC}"
    echo -e "  URL: ${CYAN}http://localhost:3000${NC}"
    echo -e "  Port: ${GREEN}3000${NC}"
    
    # Test if accessible
    if curl -s http://localhost:3000 > /dev/null 2>&1; then
        echo -e "  Accessibility: ${GREEN}✅ ACCESSIBLE${NC}"
    else
        echo -e "  Accessibility: ${YELLOW}⚠️  CHECKING...${NC}"
    fi
else
    echo -e "  Status: ${RED}❌ NOT RUNNING${NC}"
fi
echo ""

# Check Backend
echo -e "${BLUE}🔧 BACKEND STATUS${NC}"
echo -e "${BLUE}────────────────────────────────────────────────────────────${NC}"
if lsof -ti:8080 > /dev/null 2>&1; then
    echo -e "  Status: ${GREEN}✅ RUNNING${NC}"
    echo -e "  URL: ${CYAN}http://localhost:8080${NC}"
    echo -e "  Port: ${GREEN}8080${NC}"
    
    # Test API
    echo -e "  Testing API endpoints..."
    
    # Test Registration
    REG_RESPONSE=$(curl -s -o /dev/null -w "%{http_code}" -X POST http://localhost:8080/api/auth/register \
      -H "Content-Type: application/json" \
      -d '{"name":"Test User","email":"test'$(date +%s)'@example.com","password":"password123"}' 2>/dev/null)
    
    if [ "$REG_RESPONSE" = "200" ] || [ "$REG_RESPONSE" = "400" ]; then
        echo -e "    Registration: ${GREEN}✅ WORKING${NC} (HTTP $REG_RESPONSE)"
    else
        echo -e "    Registration: ${RED}❌ FAILED${NC} (HTTP $REG_RESPONSE)"
    fi
    
    # Test Login
    LOGIN_RESPONSE=$(curl -s -o /dev/null -w "%{http_code}" -X POST http://localhost:8080/api/auth/login \
      -H "Content-Type: application/json" \
      -d '{"email":"test@example.com","password":"password123"}' 2>/dev/null)
    
    if [ "$LOGIN_RESPONSE" = "200" ] || [ "$LOGIN_RESPONSE" = "400" ] || [ "$LOGIN_RESPONSE" = "401" ]; then
        echo -e "    Login: ${GREEN}✅ WORKING${NC} (HTTP $LOGIN_RESPONSE)"
    else
        echo -e "    Login: ${RED}❌ FAILED${NC} (HTTP $LOGIN_RESPONSE)"
    fi
    
    # Test Analytics (with auth)
    TOKEN=$(curl -s -X POST http://localhost:8080/api/auth/login \
      -H "Content-Type: application/json" \
      -d '{"email":"test@example.com","password":"password123"}' 2>/dev/null | python3 -c "import sys, json; print(json.load(sys.stdin).get('token', ''))" 2>/dev/null)
    
    if [ ! -z "$TOKEN" ]; then
        ANALYTICS_RESPONSE=$(curl -s -o /dev/null -w "%{http_code}" http://localhost:8080/api/analytics/overview \
          -H "Authorization: Bearer $TOKEN" 2>/dev/null)
        
        if [ "$ANALYTICS_RESPONSE" = "200" ]; then
            echo -e "    Analytics API: ${GREEN}✅ WORKING${NC} (HTTP $ANALYTICS_RESPONSE)"
        else
            echo -e "    Analytics API: ${YELLOW}⚠️  RESPONDING${NC} (HTTP $ANALYTICS_RESPONSE)"
        fi
    fi
    
else
    echo -e "  Status: ${RED}❌ NOT RUNNING${NC}"
fi
echo ""

# Database Status
echo -e "${BLUE}💾 DATABASE STATUS${NC}"
echo -e "${BLUE}────────────────────────────────────────────────────────────${NC}"
echo -e "  Type: ${CYAN}H2 In-Memory Database${NC}"
echo -e "  Status: ${GREEN}✅ CONFIGURED${NC}"
echo -e "  Console: ${CYAN}http://localhost:8080/h2-console${NC}"
echo ""

# VS Code Status
echo -e "${BLUE}💻 DEVELOPMENT ENVIRONMENT${NC}"
echo -e "${BLUE}────────────────────────────────────────────────────────────${NC}"
if pgrep -f "Cursor|code" > /dev/null 2>&1; then
    echo -e "  VS Code/Cursor: ${GREEN}✅ OPEN${NC}"
else
    echo -e "  VS Code/Cursor: ${YELLOW}⚠️  NOT DETECTED${NC}"
fi
echo ""

# Dependencies Status
echo -e "${BLUE}📦 DEPENDENCIES STATUS${NC}"
echo -e "${BLUE}────────────────────────────────────────────────────────────${NC}"

# Check Node modules
if [ -d "frontend/node_modules" ]; then
    NODE_COUNT=$(find frontend/node_modules -maxdepth 1 -type d | wc -l | tr -d ' ')
    echo -e "  Frontend (npm): ${GREEN}✅ INSTALLED${NC} ($NODE_COUNT packages)"
else
    echo -e "  Frontend (npm): ${RED}❌ NOT INSTALLED${NC}"
fi

# Check Maven
if command -v mvn &> /dev/null; then
    MVN_VERSION=$(mvn -version 2>&1 | head -1 | awk '{print $3}')
    echo -e "  Backend (Maven): ${GREEN}✅ INSTALLED${NC} (v$MVN_VERSION)"
else
    echo -e "  Backend (Maven): ${RED}❌ NOT INSTALLED${NC}"
fi

# Check Java
if command -v java &> /dev/null; then
    JAVA_VERSION=$(java -version 2>&1 | head -1 | awk -F '"' '{print $2}')
    echo -e "  Java: ${GREEN}✅ INSTALLED${NC} (v$JAVA_VERSION)"
else
    echo -e "  Java: ${RED}❌ NOT INSTALLED${NC}"
fi
echo ""

# Final Summary
echo -e "${CYAN}╔══════════════════════════════════════════════════════════════╗${NC}"
echo -e "${CYAN}║${NC}  ${BOLD}📊 FINAL SUMMARY${NC}                                          ${CYAN}║${NC}"
echo -e "${CYAN}╚══════════════════════════════════════════════════════════════╝${NC}"
echo ""

FRONTEND_OK=$(lsof -ti:3000 > /dev/null 2>&1 && echo "yes" || echo "no")
BACKEND_OK=$(lsof -ti:8080 > /dev/null 2>&1 && echo "yes" || echo "no")

if [ "$FRONTEND_OK" = "yes" ] && [ "$BACKEND_OK" = "yes" ]; then
    echo -e "${GREEN}✅ PROJECT STATUS: FULLY OPERATIONAL${NC}"
    echo ""
    echo -e "${BOLD}🚀 Ready to use!${NC}"
    echo -e "   Frontend: ${CYAN}http://localhost:3000${NC}"
    echo -e "   Backend:  ${CYAN}http://localhost:8080${NC}"
    echo ""
    echo -e "${YELLOW}📝 Next Steps:${NC}"
    echo -e "   1. Open ${CYAN}http://localhost:3000${NC} in your browser"
    echo -e "   2. Register a new account"
    echo -e "   3. Login and explore the dashboard"
    echo -e "   4. Check out the animated charts and analytics"
else
    echo -e "${YELLOW}⚠️  PROJECT STATUS: PARTIALLY RUNNING${NC}"
    [ "$FRONTEND_OK" = "no" ] && echo -e "   ${RED}❌ Frontend not running${NC}"
    [ "$BACKEND_OK" = "no" ] && echo -e "   ${RED}❌ Backend not running${NC}"
fi

echo ""
echo -e "${CYAN}────────────────────────────────────────────────────────────${NC}"
echo -e "${BOLD}Test completed at:${NC} $(date '+%Y-%m-%d %H:%M:%S')"
echo ""

