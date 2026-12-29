package org.primordion.user.app.Bestiary;

/**
 * Tiger
 * @author <a href="mailto:ken@primordion.com">Ken Webb</a>
 * @see <a href="http://www.primordion.com/Xholon">Xholon Project website</a>
 * @since 0.8.1 (Created on Jul 13, 2025)
*/
public class Tiger extends Beast {
    
    private double tigerSize = 3.0;
    
    /**
     * Get the current tiger size.
     * @return The current tiger size.
     */
    public double getTigerSize() {
        return tigerSize;
    }
    
    /**
     * Set the size of this tiger.
     * @param tigerSize The new size.
     */
    public void setTigerSize(double tigerSize) {
        this.tigerSize = tigerSize;
    }
    
    /*
     * @see org.primordion.xholon.base.Xholon#toString()
     */
    public String toString()
    {
        return super.toString()
            + " size:" + getTigerSize()
            + " behaviors:" + this.getNumChildren(false);
    }
}
