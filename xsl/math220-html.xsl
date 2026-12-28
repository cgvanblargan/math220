<?xml version="1.0" encoding="UTF-8"?>
<!-- Three small additions to the standard PreTeXt web output:                  -->
<!--  1. Gives each YouTube player a title that screen readers can announce.   -->
<!--  2. Drops the "(a)" label from example parts titled "Step 1", "Step 2".   -->
<!--  3. Gives embedded pages, like the question form, a title as well.        -->
<xsl:stylesheet version="1.0" xmlns:xsl="http://www.w3.org/1999/XSL/Transform">
  <xsl:import href="./core/pretext-html.xsl"/>

  <!-- Loads assets/math220.css on every page -->
  <xsl:param name="html.css.extra" select="'external/math220.css'"/>

  <xsl:template match="video" mode="html-id-attribute">
    <xsl:apply-imports/>
    <xsl:attribute name="title">
      <xsl:text>Video: </xsl:text>
      <xsl:choose>
        <xsl:when test="title"><xsl:value-of select="normalize-space(title)"/></xsl:when>
        <xsl:otherwise><xsl:value-of select="normalize-space(ancestor::*[self::section or self::subsection][1]/title)"/></xsl:otherwise>
      </xsl:choose>
    </xsl:attribute>
  </xsl:template>

  <xsl:template match="task[starts-with(normalize-space(title), 'Step ')]" mode="heading-birth">
    <xsl:param name="heading-level"/>
    <xsl:apply-templates select="." mode="heading-title">
      <xsl:with-param name="heading-level" select="$heading-level"/>
    </xsl:apply-templates>
  </xsl:template>

  <xsl:template match="interactive[@iframe]" mode="html-id-attribute">
    <xsl:apply-imports/>
    <xsl:if test="shortdescription">
      <xsl:attribute name="title"><xsl:value-of select="normalize-space(shortdescription)"/></xsl:attribute>
    </xsl:if>
  </xsl:template>
</xsl:stylesheet>
